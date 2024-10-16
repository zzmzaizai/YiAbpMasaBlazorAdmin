namespace Enjoy.Blazor.Components;

/// <summary>
/// 工具列组件，必须放置在 <see cref="EDataGrid{TItem}" />组件Column 模板中
/// </summary>
/// <typeparam name="TItem">数据对象类型</typeparam>
[ParametersSettable]
public sealed partial class DataGridToolbarColumn<TItem> : DataGridColumn<TItem>
{
    /// <summary>
    /// 获取/设置 当前列标题
    /// </summary>
    [Parameter]
    public string? Title
    {
        get => _title;
        set => _title = value;
    }

    /// <summary>
    /// 获取/设置 是否支持冻结，默认为空不冻结。
    /// </summary>
    [Parameter]
    public bool Fixed
    {
        get => _fixed;
        set => _fixed = value;
    }

    /// <summary>
    /// 获取/设置 指示是否尾部（与<see cref="Fixed"/>配合指尾部冻结）
    /// </summary>
    [Parameter]
    public bool Tail
    {
        get => _tail;
        set => _tail = value;
    }

    /// <summary>
    /// 获取/设置 当前列列宽 Pixels(px)。
    /// </summary>
    [Parameter]
    public int? Width
    {
        get => _width;
        set => _width = value;
    }

    /// <summary>
    /// 获取/设置 当前列最小列宽 Pixels(px)。
    /// </summary>
    [Parameter]
    public int? MinWidth
    {
        get => _minWidth;
        set => _minWidth = value;
    }

    /// <summary>
    /// 获取/设置 当前列最大列宽 Pixels(px)。
    /// </summary>
    [Parameter]
    public int? MaxWidth
    {
        get => _maxWidth;
        set => _maxWidth = value;
    }

    /// <summary>
    /// 获取/设置 表头单元格内容对齐方式
    /// </summary>
    [Parameter]
    public DataTableHeaderAlign HeaderAlign
    {
        get => _headerAlign;
        set => _headerAlign = value;
    }

    /// <summary>
    /// 获取/设置 内容对齐方式
    /// </summary>
    [Parameter]
    public DataTableHeaderAlign Align
    {
        get => _align;
        set => _align = value;
    }

    /// <summary>
    /// 获取/设置 内容模板，Context为 <see cref="{TItem}"/>
    /// </summary>
    [Parameter]
    public RenderFragment<NotNullRef<TItem>>? Template { get; set; }

    /// <summary>
    /// 获取/设置 是否支持调整列宽，默认为 false。
    /// </summary>
    [Parameter]
    public bool Resizable
    {
        get => _resizable;
        set => _resizable = value;
    }

    public DataGridToolbarColumn() : base()
    {
        _fixed = true;
        _tail = true;
        _headerAlign = DataTableHeaderAlign.Center;
        _align = DataTableHeaderAlign.Center;
    }

    public override ColumnType GetCategory() => ColumnType.Tool;

	protected override RenderFragment RenderBodyCellContent(DataGridRow<TItem> row) => new(builder =>
	{
        if (row.Context.Editing)
        {
            builder
                .OpenRazorComponent<MButton>()
                .SetComponentParameter(nameof(MButton.Icon), true)
                .SetComponentParameter(nameof(MButton.OnClickStopPropagation), true)
                .SetComponentParameter(nameof(MButton.OnClick), row.OnSaveEditItem)
                .SetComponentFragment(nameof(MButton.ChildContent), icon => icon
                    .OpenRazorComponent<MIcon>()
                    .SetComponentFragment(nameof(MIcon.ChildContent), "mdi-content-save")
                    .CloseRazorComponent())
                .CloseRazorComponent()
                //
                .OpenRazorComponent<MButton>()
                .SetComponentParameter(nameof(MButton.Icon), true)
                .SetComponentParameter(nameof(MButton.OnClickStopPropagation), true)
                .SetComponentParameter(nameof(MButton.OnClick), row.OnResetEditForm)
                .SetComponentFragment(nameof(MButton.ChildContent), icon => icon
                    .OpenRazorComponent<MIcon>()
                    .SetComponentFragment(nameof(MIcon.ChildContent), "mdi-refresh")
                    .CloseRazorComponent())
                .CloseRazorComponent()
                //
                .OpenRazorComponent<MButton>()
                .SetComponentParameter(nameof(MButton.Icon), true)
                .SetComponentParameter(nameof(MButton.OnClickStopPropagation), true)
                .SetComponentParameter(nameof(MButton.OnClick), row.OnClearEditForm)
                .SetComponentFragment(nameof(MButton.ChildContent), icon => icon
                    .OpenRazorComponent<MIcon>()
                    .SetComponentFragment(nameof(MIcon.ChildContent), "mdi-broom")
                    .CloseRazorComponent())
                .CloseRazorComponent()
                //
                .OpenRazorComponent<MButton>()
                .SetComponentParameter(nameof(MButton.Icon), true)
                .SetComponentParameter(nameof(MButton.OnClickStopPropagation), true)
                .SetComponentParameter(nameof(MButton.OnClick), row.OnCancelEditing)
                .SetComponentFragment(nameof(MButton.ChildContent), icon => icon
                    .OpenRazorComponent<MIcon>()
                    .SetComponentParameter(nameof(MIcon.Class), "mdi-rotate-180")
                    .SetComponentFragment(nameof(MIcon.ChildContent), "mdi-subdirectory-arrow-left")
                    .CloseRazorComponent())
                .CloseRazorComponent();
        }
		else if (row.Context.Adding)
		{
			builder
				.OpenRazorComponent<MButton>()
				.SetComponentParameter(nameof(MButton.Icon), true)
				.SetComponentParameter(nameof(MButton.OnClickStopPropagation), true)
				.SetComponentParameter(nameof(MButton.OnClick), row.OnClearEditForm)
				.SetComponentFragment(nameof(MButton.ChildContent), icon => icon
					.OpenRazorComponent<MIcon>()
					.SetComponentFragment(nameof(MIcon.ChildContent), "mdi-broom")
					.CloseRazorComponent())
				.CloseRazorComponent()
                //
				.OpenRazorComponent<MButton>()
				.SetComponentParameter(nameof(MButton.Icon), true)
				.SetComponentParameter(nameof(MButton.OnClickStopPropagation), true)
				.SetComponentParameter(nameof(MButton.OnClick), row.OnValidate)
				.SetComponentFragment(nameof(MButton.ChildContent), icon => icon
					.OpenRazorComponent<MIcon>()
					.SetComponentFragment(nameof(MIcon.ChildContent), "mdi-check-all")
					.CloseRazorComponent())
				.CloseRazorComponent();
		}
		else if (Template is not null)
        {
            builder
                .OpenRazorComponent<DataGridAction<TItem>>()
                .SetComponentParameter(nameof(DataGridAction<TItem>.DataGrid), DataGrid)
                .SetComponentParameter(nameof(DataGridAction<TItem>.Row), row)
                .SetComponentFragment(nameof(DataGridAction<TItem>.ChildContent), Template(new(row.Context.Data)))
                .CloseComponent();
        }
	});
}