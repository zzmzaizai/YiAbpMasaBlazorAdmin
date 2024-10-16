using shortid;
using System.ComponentModel;

namespace Enjoy.Blazor.Components;

/// <summary>
/// DataGrid Component
/// </summary>
/// <typeparam name="TItem"></typeparam>
[CascadingTypeParameter(nameof(TItem))]
public partial class EDataGrid<TItem> : ComponentBase
{
    private const string JsFunction = "Blazor.bindDotNetWithElement";

	/// <summary>
	/// In the ES6 module, the callback wrapper for the current <see cref="EDataGrid{TItem}"/> component.
	/// </summary>
	private readonly DotNetObjectReference<EDataGrid<TItem>> _internop;

    /// <summary>
    /// The field name bound to the filtering criteria used for caching custom queries.
    /// </summary>
    private readonly Dictionary<Expression, string> _customFilterKeys = [];

    /// <summary>
    /// Used to cache the filtering criteria used for custom queries.
    /// </summary>
    private readonly Dictionary<string, FilterCondition> _customFilterConditions = [];

	/// <summary>
	/// the data source for the <see cref="EDataGrid{TItem}"/>.
	/// </summary>
	private IEnumerable<TItem>? _data;

    /// <summary>
    /// The currently selected data item.
    /// </summary>
    private List<TItem>? _value;

    /// <summary>
    /// When binding selected data items, a comparison function is required to compare two TItem objects.
    /// </summary>
    private IEqualityComparer<TItem>? _comparer;

	// Define the manually controllable refresh parts within the component.
	private Defer? _customFilterForm;
    private IRefreshState? _editForm;
    private DataGridMask _mask = default!;
    private DataGridBody<TItem> _body = default!;

	/// <summary>
	/// Indicates whether the parameter has been resolved.
	/// </summary>
	private bool _parameterParsed;

    /// <summary>
    /// After parameter loading is complete, the outer container of the <see cref="MTable{TItem}"/> 
    /// will be locked and rendering will not be allowed. It will only be re rendered when the size 
    /// of the page where the component is located changes and there is a movement or desktop switch.
    /// By setting the <see cref="MTable{TItem}.CardView"/> parameter or <see cref="MTable{TItem}.BreakWidth"/>,
    /// The parameter can lock the component state and avoid re rendering completely.
    /// </summary>
    private bool _preventRender;

    /// <summary>
    /// Used to indicate that the data source of the current component has changed.
    /// </summary>
    private bool _parameterDataChanged;

    /// <summary>
    /// Used to indicate that the selected data item for the binding of the current component has changed.
    /// </summary>
    private bool _parameterValueChanged;

    /// <summary>
    /// Indicate whether the current display is in card view (usually used on mobile devices).
    /// After the parameter parsing is completed, the component will be called through JS to 
    /// obtain the current page width. If it is lower than the <see cref="MTable{TItem}.BreakWidth"/> set value, it will determine 
    /// whether to render and display in card view mode.
    /// </summary>
    private bool _isCardView;
    public bool IsCardView => _isCardView;

    /// <summary>
    /// Component unique number, automatically generated, non configurable.
    /// </summary>
    public string Id { get; }

    /// <summary>
    /// Indicates whether the current mode is dark, and this value will be cascaded to the component content.
    /// </summary>
    public bool IsDark => Dark || (!Light && CascadingIsDark);

	/// <summary>
	/// Constructs an instance of <see cref="EDataGrid{TItem}"/>.
	/// </summary>
	public EDataGrid()
    {
        Id = ShortId.Generate(new(false, false, 8));
        _internop = DotNetObjectReference.Create(this);
        _customFilterConditions = [];

        I18nProps = new();
        RootFilterCondition = new();
        RootDataContext = new(new(), 0, 0, null) { Expanded = true };
    }

    [Inject][NotNull] private I18n? I18n { get; set; }

    [Inject][NotNull] private IJSRuntime? JSRuntime { get; set; }

    [Inject][NotNull] private IPopupService? Popup { get; set; }

    /// <summary>
    /// <inheritdoc/>
    /// </summary>
    /// <returns></returns>
    protected override bool ShouldRender() => !_preventRender;

    /// <summary>
    /// <inheritdoc/>
    /// </summary>
    /// <returns></returns>
    protected override void OnInitialized()
    {
        _comparer = PropertyAccess.BuildEqualityComparer(KeyProperty, EqualityComparer);
    }

    /// <summary>
    /// <inheritdoc/>
    /// </summary>
    /// <returns></returns>
    public override async Task SetParametersAsync(ParameterView parameters)
    {
        await base.SetParametersAsync(parameters);
        if (_editForm is not null)
        {
            await _editForm.RefreshStateAsync();
        }
        if (_body is not null)
        {
            await _body.RefreshAdderAsync();
        }
        if (_customFilterForm is not null)
        {
            await _customFilterForm.RefreshStateAsync();
        }
    }

    /// <summary>
    /// <inheritdoc/>
    /// </summary>
    /// <returns></returns>
    protected override async Task OnParametersSetAsync()
    {
        // After the first complete rendering of the component,
        // if the Data and Value parameters change,
        // they need to be re rendered
        if (!_parameterParsed)
            return;

        if (_parameterDataChanged)
        {
            _parameterDataChanged = false;
            await RefreshAsync(false);
        }
        else if (_parameterValueChanged)
        {
            _parameterValueChanged = false;
            RootDataContext.SelectChildren(false);
            if (_value?.Count > 0)
            {
                RootDataContext.UpdateSelected(_value, _comparer);
            }
            await _body.RefreshStateAsync();
        }
    }

    /// <summary>
    /// <inheritdoc/>
    /// </summary>
    /// <returns></returns>
    protected override async Task OnAfterRenderAsync(bool firstRender)
    {
        await Task.Delay(16);
        if (firstRender)
        {
            var width = await JSRuntime.InvokeAsync<int>(JsFunction, Id, _internop, new DataGridInitSetting(ClickToSelect));

            _isCardView = width < BreakWidth && width > 0;

            await ReloadAsync(false);

            if (ExpandTemplate is not null)
                _ = new DataGridTogglerColumn<TItem>(this);
            
            BuildColumns();

            _preventRender = false;
            _parameterParsed = true;

            StateHasChanged();
        }
        else if (!_preventRender)
        {
            _preventRender = true;

            await _mask.CloseAsync();
            OnFirstRenderComplete?.Invoke();
        }
    }

    /// <summary>
    /// <inheritdoc/>
    /// </summary>
    /// <returns></returns>
    void IDisposable.Dispose()
    {
        DisposeColumn();

        GC.SuppressFinalize(this);
    }

    /// <summary>
    /// 
    /// </summary>
    internal string? ClassValue => new StringBuilder(Class)
        .AddClass("theme--dark", "theme--light", IsDark)
        .AddClass("dense", Dense)
        .ToString();

    /// <summary>
    /// 
    /// </summary>
    /// <param name="key"></param>
    /// <returns></returns>
	public string I18nT(string key)
    {
        return key switch
        {
            EnjoyI18nKey.NullText => I18n.T(key, false) ?? I18nProps.Null ?? "无",
            EnjoyI18nKey.EmptyText => I18n.T(key, false) ?? I18nProps.Empty ?? "空白",

            EnjoyI18nKey.LogicalOperator_OrText => I18n.T(key, false) ?? I18nProps.LogicalOperatorOr ?? "或者",
            EnjoyI18nKey.LogicalOperator_AndText => I18n.T(key, false) ?? I18nProps.LogicalOperatorAnd ?? "并且",

            EnjoyI18nKey.BoolValue_FalseText => I18n.T(key, false) ?? I18nProps.BooleanValueFalse ?? "假",
            EnjoyI18nKey.BoolValue_TrueText => I18n.T(key, false) ?? I18nProps.BooleanValueTrue ?? "真",

            EnjoyI18nKey.ComparisonOperator_UnsetText => I18n.T(key, false) ?? I18nProps.ComparisonOperatorUnset ?? "?",
            EnjoyI18nKey.ComparisonOperator_EqualText => I18n.T(key, false) ?? I18nProps.ComparisonOperatorEqual ?? "等于",
            EnjoyI18nKey.ComparisonOperator_NotEqualText => I18n.T(key, false) ?? I18nProps.ComparisonOperatorNotEqual ?? "不等于",
            EnjoyI18nKey.ComparisonOperator_LessThanText => I18n.T(key, false) ?? I18nProps.ComparisonOperatorLessThan ?? "小于",
            EnjoyI18nKey.ComparisonOperator_LessThanOrEqualText => I18n.T(key, false) ?? I18nProps.ComparisonOperatorLessThanOrEqual ?? "小于等于",
            EnjoyI18nKey.ComparisonOperator_GreaterThanText => I18n.T(key, false) ?? I18nProps.ComparisonOperatorGreaterThan ?? "大于",
            EnjoyI18nKey.ComparisonOperator_GreaterThanOrEqualText => I18n.T(key, false) ?? I18nProps.ComparisonOperatorGreaterThanOrEqual ?? "大于等于",
            EnjoyI18nKey.ComparisonOperator_IsNullText => I18n.T(key, false) ?? I18nProps.ComparisonOperatorIsNull ?? "是没有值",
            EnjoyI18nKey.ComparisonOperator_IsNotNullText => I18n.T(key, false) ?? I18nProps.ComparisonOperatorIsNotNull ?? "是有值",
            EnjoyI18nKey.ComparisonOperator_ContainsText => I18n.T(key, false) ?? I18nProps.ComparisonOperatorContains ?? "包含",
            EnjoyI18nKey.ComparisonOperator_NotContainsText => I18n.T(key, false) ?? I18nProps.ComparisonOperatorNotContains ?? "不包含",
            EnjoyI18nKey.ComparisonOperator_InText => I18n.T(key, false) ?? I18nProps.ComparisonOperatorIn ?? "被包含",
            EnjoyI18nKey.ComparisonOperator_NotInText => I18n.T(key, false) ?? I18nProps.ComparisonOperatorNotIn ?? "未被包含",
            EnjoyI18nKey.ComparisonOperator_IsEmptyText => I18n.T(key, false) ?? I18nProps.ComparisonOperatorIsEmpty ?? "是空白",
            EnjoyI18nKey.ComparisonOperator_IsNotEmptyText => I18n.T(key, false) ?? I18nProps.ComparisonOperatorIsNotEmpty ?? "不是空白",
            EnjoyI18nKey.ComparisonOperator_StartsWithText => I18n.T(key, false) ?? I18nProps.ComparisonOperatorStartsWith ?? "头匹配",
            EnjoyI18nKey.ComparisonOperator_EndsWithText => I18n.T(key, false) ?? I18nProps.ComparisonOperatorEndsWith ?? "尾匹配",

            EnjoyI18nKey.DataGrid_LoadingText => I18n.T(key, false) ?? I18nProps.Loading ?? "数据加载中...",
            EnjoyI18nKey.DataGrid_EmptyContentText => I18n.T(key, false) ?? I18nProps.EmptyContent ?? "没有要显示的记录。",
            EnjoyI18nKey.DataGrid_Confirm_Title => I18n.T(key, false) ?? I18nProps.ConfirmTitle ?? "提示",
            EnjoyI18nKey.DataGrid_Confirm_Text => I18n.T(key, false) ?? I18nProps.ConfirmContent ?? "确认要执行操作？",

            EnjoyI18nKey.DataGrid_Topbar_GroupDragText => I18n.T(key, false) ?? I18nProps.TopbarGroup ?? "拖拽列到此分组",
            EnjoyI18nKey.DataGrid_Topbar_SettingDialogTitle => I18n.T(key, false) ?? I18nProps.TopbarSet ?? "拖拽列到此配置",
            EnjoyI18nKey.DataGrid_Topbar_ReorderAlertText => I18n.T(key, false) ?? I18nProps.TopbarReorderLimit ?? "当前列组下最后1列不可排序。",
            EnjoyI18nKey.DataGrid_Topbar_Filterable => I18n.T(key, false) ?? I18nProps.TopbarFilterable ?? "可筛选",

            EnjoyI18nKey.DataGrid_Editor_AddText => I18n.T(key, false) ?? I18nProps.EditorAdd ?? "新增",
            EnjoyI18nKey.DataGrid_Editor_DeleteText => I18n.T(key, false) ?? I18nProps.EditorDelete ?? "删除",
            EnjoyI18nKey.DataGrid_Editor_EditText => I18n.T(key, false) ?? I18nProps.EditorEdit ?? "编辑",
            EnjoyI18nKey.DataGrid_Editor_QueryText => I18n.T(key, false) ?? I18nProps.EditorQuery ?? "查询",
            EnjoyI18nKey.DataGrid_Editor_ExportText => I18n.T(key, false) ?? I18nProps.EditorExport ?? "导出",
            EnjoyI18nKey.DataGrid_Editor_CancelText => I18n.T(key, false) ?? I18nProps.EditorCancel ?? "取消",
            EnjoyI18nKey.DataGrid_Editor_ConfirmText => I18n.T(key, false) ?? I18nProps.EditorConfirm ?? "确认",
            EnjoyI18nKey.DataGrid_Editor_TemplatePrompt => I18n.T(key, false) ?? I18nProps.EditorTemplatePrompt ?? "请配置模板插槽：{0}。",
            EnjoyI18nKey.DataGrid_Editor_CallbackPrompt => I18n.T(key, false) ?? I18nProps.EditorCallbackPrompt ?? "请配置回调方法：{0}。",
            EnjoyI18nKey.DataGrid_Editor_SelectPrompt => I18n.T(key, false) ?? I18nProps.EditorSelectPrompt ?? "请选中或设置要处理的数据行。",
            EnjoyI18nKey.DataGrid_Editor_DeletePrompt => I18n.T(key, false) ?? I18nProps.EditorDeletePrompt ?? "确认要删除选中的数据行吗!",

            EnjoyI18nKey.DataGrid_Operate_Title => I18n.T(key, false) ?? I18nProps.OperateTitle ?? "操作",
            EnjoyI18nKey.DataGrid_Operate_FilterText => I18n.T(key, false) ?? I18nProps.OperateFilter ?? "筛选",
            EnjoyI18nKey.DataGrid_Operate_ClearText => I18n.T(key, false) ?? I18nProps.OperateClear ?? "清除",
            EnjoyI18nKey.DataGrid_Operate_CancelText => I18n.T(key, false) ?? I18nProps.OperateCancel ?? "撤销",
            EnjoyI18nKey.DataGrid_Operate_ResetText => I18n.T(key, false) ?? I18nProps.OperateReset ?? "重置",
            EnjoyI18nKey.DataGrid_Operate_SaveText => I18n.T(key, false) ?? I18nProps.OperateSave ?? "保存",

            EnjoyI18nKey.DataGrid_Filter_ApplyText => I18n.T(key, false) ?? I18nProps.FilterApply ?? "应用",
            EnjoyI18nKey.DataGrid_Filter_ClearText => I18n.T(key, false) ?? I18nProps.FilterClear ?? "清除",
            EnjoyI18nKey.DataGrid_Filter_DynamicTitle => I18n.T(key, false) ?? I18nProps.FilterDynamic ?? "动态筛选",

            EnjoyI18nKey.DataGrid_Pager_ItemsPerPage => I18n.T(key, false) ?? I18nProps.PagerItemsPerPage ?? "每页数目：",
            EnjoyI18nKey.DataGrid_Pager_PageSummary => I18n.T(key, false) ?? I18nProps.PagerPageSummary ?? "{0}-{1} 共 {2}",

            _ => key,
        };
    }

    /// <summary>
    /// 
    /// </summary>
    /// <param name="breaked"></param>
    /// <returns></returns>
    [JSInvokable, EditorBrowsable(EditorBrowsableState.Never)]
    public Task OnBreak(bool breaked)
    {
        _isCardView = breaked;
        return _body.RefreshStateAsync();
    }

    /// <summary>
    /// 
    /// </summary>
    /// <param name="colId"></param>
    /// <param name="width"></param>
    /// <returns></returns>
    [JSInvokable, EditorBrowsable(EditorBrowsableState.Never)]
    public async Task OnResize(string? colId, int? width)
    {
        if (string.IsNullOrEmpty(colId) || !width.HasValue)
            return;

        var column = AllColumns.SingleOrDefault(x => x.Id == colId);
        if (column is null)
            return;

        column.SetWidth(width);

        CalculateCssStyles();

        if (OnColumnResized is not null)
            await OnColumnResized(new((column.GetKey(),column.GetTitle()), width!.Value));
    }

    /// <summary>
    /// 
    /// </summary>
    /// <param name="from"></param>
    /// <param name="to"></param>
    /// <returns></returns>
    [JSInvokable, EditorBrowsable(EditorBrowsableState.Never)]
    public async Task OnReorder(string? from, string? to)
    {
        if (string.IsNullOrEmpty(from) || string.IsNullOrEmpty(to) || from == to)
            return;

        var reorderFrom = LeafColumns.SingleOrDefault(x => x.Id == from);
        var reorderTo = LeafColumns.SingleOrDefault(x => x.Id == to);
        if (reorderFrom is null || reorderTo is null)
            return;

        var indexFrom = LeafColumns.IndexOf(reorderFrom);
        var indexTo = LeafColumns.IndexOf(reorderTo);
        var parentFrom = reorderFrom.GetParent();
        var parentTo = reorderTo.GetParent();
        var offset = indexFrom > indexTo ? 0 : 1;

        if (parentFrom is null)
        {
            OrphanColumns.Remove(reorderFrom);
        }
        else if (parentFrom.Children.Count > 1)
        {
            reorderFrom.SetParent(null);
            parentFrom.RemoveColumn(reorderFrom);
        }
        else
        {
            await Popup.ConfirmAsync(
                I18nT(EnjoyI18nKey.DataGrid_Confirm_Title),
                I18nT(EnjoyI18nKey.DataGrid_Topbar_ReorderAlertText),
                AlertTypes.Warning);
            return;
        }


        if (parentTo is null)
        {
            OrphanColumns.Insert(OrphanColumns.IndexOf(reorderTo) + offset, reorderFrom);
        }
        else
        {
            parentTo.InsertColumn(reorderFrom, reorderTo, offset);
            reorderFrom.SetParent(parentTo);
        }

        BuildColumns();

        if (OnColumnReordered is not null)
            await OnColumnReordered(new DataGridColumnReorderedEventArgs(
                (reorderFrom.GetKey(), reorderFrom.GetTitle()), indexFrom, indexTo));

        await _mask.ShowAsync();
        await _body.RefreshStateAsync();
        await _mask.CloseAsync();
    }

    /// <summary>
    /// 
    /// </summary>
    /// <param name="colId"></param>
    /// <returns></returns>
    [JSInvokable, EditorBrowsable(EditorBrowsableState.Never)]
    public async Task OnGroup(string? colId)
    {
        if (TryGetColumn(colId, out var column) && column!.GetGroupable())
            await AddGroup(column);
    }

    /// <summary>
    /// 
    /// </summary>
    /// <param name="rowName"></param>
    /// <returns></returns>
    [JSInvokable, EditorBrowsable(EditorBrowsableState.Never)]
    public async Task OnSelect(string? rowName)
    {
        if (rowName == "r-0.0")
        {
            RootDataContext.ToggleSelect();
            await UpdateValue();
        }
        else if (RootDataContext.TryGetContext(rowName, out var thisRow))
        {
            if (!IsTreeTable && !Multiple)
            {
                var lastRow = RootDataContext.GetFirstSelected();
                if (lastRow is null || lastRow.Name == thisRow!.Name)
                {
                    thisRow!.ToggleSelect();
                }
                else
                {
                    lastRow.CascadeSelect(false);
                    thisRow.CascadeSelect(true);
                }
            }
            else
            {
                thisRow!.ToggleSelect();
            }
            await UpdateValue();
        }
    }

    /// <summary>
    /// 
    /// </summary>
    /// <param name="option"></param>
    /// <returns></returns>
	[JSInvokable, EditorBrowsable(EditorBrowsableState.Never)]
    public async Task OnClick(DataGridRowClickOption option)
    {
        if (RootDataContext.TryGetContext(option.RowName, out var context))
        {
            DataGridColumn<TItem>? column = null;
			if (!string.IsNullOrEmpty(option.ColId))
				TryGetColumn(option.ColId, out column);

			var args = new DataGridRowMouseEventArgs<TItem>(context!.Data, option, column);
            if (ClickToSelect)
            {
                await OnSelect(option.RowName);
                await UpdateValue();
            }
            if (option.IsDblClick && OnRowDoubleClick is not null)
            {
                await OnRowDoubleClick(args);
            }
            else if (OnRowClick is not null)
            {
                await OnRowClick(args);
            }
        }
    }

    /// <summary>
    /// 
    /// </summary>
    /// <returns></returns>
	internal async Task UpdateValue()
    {
        _value = RootDataContext.GetSelectedValues();
        if (ValueChanged.HasDelegate)
        {
            await ValueChanged.InvokeAsync(Value);
        }
    }

    Task IDataGrid<TItem>.UpdateValue() => UpdateValue();
}
  