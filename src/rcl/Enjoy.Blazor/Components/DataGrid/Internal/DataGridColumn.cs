using shortid;
using shortid.Configuration;

namespace Enjoy.Blazor.Components.DataGrid.Internal;

/// <summary>
/// <see cref="IDataGridColumn"/> 表格列组件基类
/// </summary>
/// <typeparam name="TItem">绑定数据对象</typeparam>
public abstract class DataGridColumn<TItem> : ComponentBase, IDataGridColumn
{
	private int _depth;
	private string? _calcHeadCssClass;
	private string? _calcHeadCssStyle;
	private string? _calcBodyCssClass;
	private string? _calcBodyCssStyle;

	private readonly DataGridFilterCondition _rowFilter;
	private readonly DataGridFilterCondition _headFilter1;
	private readonly DataGridFilterCondition _headFilter2;
	private readonly DataGridColumnStateCache _stateCache;

	protected readonly DataGridColumnInitProps _props;
	protected readonly List<DataGridColumn<TItem>> _children = [];

	protected DataGridColumn<TItem>? _parent;
	protected string? _key;
	protected string? _title;

	protected FieldIdentifier? _fieldIdentifier;
	protected string? _propertyName;
	protected Type? _propertyType;
	protected Type? _propertyValueType;
	protected bool _propertyNullable = true;

	protected string? _cellCssClass;
	protected string? _headerCellCssClass;

	protected int? _width;
	protected int? _minWidth;
	protected int? _maxWidth;

	protected bool _fixed;
	protected bool _tail;
	protected bool _truncate;
	protected bool _caseInsensitive = true;

	protected bool _visible = true;
	protected bool _sortable;
	protected bool _resizable;
	protected bool _reorderable;
	protected bool _groupable;
	protected bool _settable;

	protected bool _expandable;
	protected bool _treeSelectable;

	protected bool _keywords;
	protected bool _headFilterable;
	protected bool _rowFilterable;
	protected bool _dynamicFilterable;

	protected CultureInfo _culture;
	protected string? _locale;
	protected DataTableHeaderAlign _headerAlign;
	protected DataTableHeaderAlign _align;
	protected SortDirection _direction;

	protected RenderFragment? _columns;
	protected RenderFragment? _template;
	protected RenderFragment? _editTemplate;
	protected RenderFragment? _headerTemplate;

	protected RenderFragment<IDataGridFilterColumn>? _filterTemplate;
	protected LogicalOperator _logical = LogicalOperator.Or;

	protected string? _formatString;
	protected Action<DataGridColumnInitProps>? _initProps;

	public string Id { get; }

	public bool Initialized { get; private set; }

	public bool IsString { get; private set; }

	public bool IsNumeric { get; private set; }

	public bool IsEnumerable { get; private set; }

	public bool IsDateRelated { get; private set; }

	public bool IsEnum { get; private set; }

	public bool IsBool { get; private set; }

	public DataGridFilterCondition RowFilter => _rowFilter;

	public DataGridFilterCondition HeadFilter1 => _headFilter1;

	public DataGridFilterCondition HeadFilter2 => _headFilter2;

	[CascadingParameter]
	[NotNull]
	public IDataGrid<TItem>? DataGrid { get; set; }

	internal List<DataGridColumn<TItem>> Children => _children;

	internal string? GroupingColumnId { get; set; }

	internal bool IsGrouping { get; set; }

	internal DataGridColumnStateCache StateCache => _stateCache;

	public DataGridColumn()
	{
		Id = ShortId.Generate(new GenerationOptions(false, false, 8));
		_stateCache = new();
		_culture = CultureInfo.CurrentCulture;
		_props = new();
		_rowFilter = new DataGridFilterCondition(this);
		_headFilter1 = new DataGridFilterCondition(this);
		_headFilter2 = new DataGridFilterCondition(this);
	}

	protected override void OnInitialized()
	{
		Initialized = true;

		if (DataGrid is null)
		{
			throw new ArgumentNullException(nameof(DataGrid));
		}

		CalcCssStyles();

		DataGrid.Add(this);

		_parent?.AddColumn(this);
		var locate = _locale ?? DataGrid.Locate;
		if (!string.IsNullOrEmpty(locate))
		{
			try
			{
				_culture = CultureInfo.GetCultureInfo(locate);
			}
			catch { }
		}

		//解析类型信息
		InitializePropertyType();

		//初始化筛选器
		_rowFilter.Reset();
		_headFilter1.Reset();
		_headFilter2.Reset();

		if (_initProps is not null)
		{
			_initProps(_props);

			_rowFilter.Logical = LogicalOperator.Or;
			_rowFilter.Comparison = _props.RowFilterComparison;
			_rowFilter.SetValue(_props.RowFilterValue);

			_headFilter1.Logical = _props.HeadFilterLogicaler;
			_headFilter1.Comparison = _props.HeadFilter1Comparison;
			_headFilter1.SetValue(_props.HeadFilter1Value);

			_headFilter2.Logical = _props.HeadFilterLogicaler;
			_headFilter2.Comparison = _props.HeadFilter2Comparison;
			_headFilter2.SetValue(_props.HeadFilter2Value);
		}
	}

	protected override void BuildRenderTree(RenderTreeBuilder builder)
	{
		if (_columns is not null)
		{
			builder
				.OpenRazorComponent<CascadingValue<DataGridColumn<TItem>>>()
				.SetComponentParameter(nameof(CascadingValue<DataGridColumn<TItem>>.Value), this)
				.SetComponentParameter(nameof(CascadingValue<DataGridColumn<TItem>>.ChildContent), _columns)
				.CloseComponent();
		}
	}

	private Task SortCallback() => DataGrid.Sort(this);

	private void InitializePropertyType()
	{
		if (Initialized && _propertyType is not null)
		{
			var underlyingType = Nullable.GetUnderlyingType(_propertyType);
			_propertyValueType = underlyingType ?? _propertyType;
			var typeCode = Type.GetTypeCode(_propertyValueType);

			_propertyNullable = underlyingType is not null;
			if (_propertyValueType.IsEnum)
			{
				IsEnum = true;
			}
			else if (typeCode == TypeCode.SByte || typeCode == TypeCode.Byte || typeCode == TypeCode.Int16 ||
				typeCode == TypeCode.UInt16 || typeCode == TypeCode.Int32 || typeCode == TypeCode.UInt32 ||
				typeCode == TypeCode.Int64 || typeCode == TypeCode.UInt64 || typeCode == TypeCode.Single ||
				typeCode == TypeCode.Double || typeCode == TypeCode.Decimal)
			{
				IsNumeric = true;
			}
			else if (typeCode == TypeCode.String)
			{
				IsString = true;
			}
			else if (typeCode == TypeCode.Boolean)
			{
				IsBool = true;
			}
			else if (_propertyValueType == typeof(DateTime) || _propertyValueType == typeof(DateTimeOffset) ||
				_propertyValueType == typeof(DateOnly) || _propertyValueType == typeof(TimeOnly) ||
				_propertyValueType == typeof(DateTimeOffset))
			{
				IsDateRelated = true;
			}
			else if (_propertyValueType.IsGenericType && _propertyValueType.IsAssignableTo(typeof(IEnumerable)))
			{
				IsEnumerable = true;
			}
		}
	}

	public void AddColumn(DataGridColumn<TItem> column)
	{
		if (!_children.Contains(column))
		{
			_children.Add(column);
		}
	}

	public void RemoveColumn(DataGridColumn<TItem> column)
	{
		_children.Remove(column);
	}

	public void InsertColumn(DataGridColumn<TItem> column, DataGridColumn<TItem> target, int offset)
	{
		_children.Insert(_children.IndexOf(target) + offset, column);
	}

	public DataGridColumn<TItem>? GetParent() => _parent;

	public bool SetParent(DataGridColumn<TItem>? parent)
	{
		if (parent is null || parent.GetCategory() == ColumnType.Groups)
		{
			_parent = parent;
			return true;
		}

		return false;
	}

	public string? GetKey() => _key;

	public virtual ColumnType GetCategory() => ColumnType.Data;

	public CultureInfo GetCultureInfo() => _culture;

	public void SetDepth(int depth) => _depth = depth;

	public string? GetTitle() => _title;

	public string? GetPropertyName() => _propertyName;

	public Type? GetPropertyType() => _propertyType;

	public bool GetSettable() => _settable;

	public bool GetTreeSelectable() => _treeSelectable;

	public string? GetFormatString() => _formatString;

	public bool GetCaseInsensitive() => _caseInsensitive;

	public DataTableHeaderAlign GetTextAlign() => _align;

	public DataTableHeaderAlign GetHeaderAlign() => _headerAlign;

	public SortDirection GetDirection() => _direction;

	public void SetDirection(SortDirection value) => _direction = value;

	public bool GetTextTruncate() => _truncate;

	public RenderFragment? GetColumns() => _columns;

	#region Column display status settings

	public bool GetVisible() => _visible;

	public void SetVisible(bool value)
	{
		_visible = value;

		if (_parent is not null)
		{
			if (value)
			{
				_parent.SetVisible(true);
			}
			else if (!_parent.Children.Any(x => x.GetVisible()))
			{
				_parent.SetVisible(false);
			}
		}
	}

	public bool GetSortable() => _sortable;

	public void SetSortable(bool value) => _sortable = value;

	public bool GetResizable() => _resizable;

	public void SetResizable(bool value) => _resizable = value;

	public bool GetReorderable() => _reorderable && GetCategory() == ColumnType.Data;

	public void SetReorderable(bool value) => _reorderable = value;

	public bool GetGroupable() => _groupable;

	public void SetGroupable(bool value) => _groupable = value;

	public (bool Fixed, bool Tail) GetFrozen() => (_fixed, _tail);

	public void SetFrozrn((bool Fixed, bool Tail) value)
	{
		(_fixed, _tail) = value;
		CalcCssStyles();
	}

	internal void RefreshStateCache()
	{
		_stateCache.Visible = GetVisible();
		_stateCache.Sortable = GetSortable();
		_stateCache.Reorderable = GetReorderable();
		_stateCache.Resizable = GetResizable();
		_stateCache.Groupable = GetGroupable();
		_stateCache.Frozen = GetFrozen();
	}
	#endregion

	#region
	public bool IsFrozen() => (_fixed || _tail) && _parent is null && _columns is null && GetCategory() != ColumnType.Groups;

	public bool IsFrozen(out bool frozen, out bool tail)
	{
		if (!_fixed && !_tail || _parent is not null || _columns is not null || GetCategory() == ColumnType.Groups)
		{
			frozen = false;
			tail = false;
			return false;
		}

		frozen = _fixed && !_tail;
		tail = _tail;
		return _fixed || _tail;
	}

	public bool IsFixed() => _fixed && !_tail && _parent is null && _columns is null && GetCategory() != ColumnType.Groups;

	public bool IsTail() => _tail && _parent is null && _columns is null && GetCategory() != ColumnType.Groups;

	private int? GetZaxisIndex(bool isBody)
	{
		if (!_fixed && !_tail || _parent is not null || _columns is not null)
		{
			return null;
		}

		var category = GetCategory();
		if (category == ColumnType.Groups)
		{
			return null;
		}

		var zIndex = 1;
		if (_tail)
		{
			if (category == ColumnType.Tool)
			{
				zIndex += 1;
			}
		}
		else
		{
			zIndex += 1;
			if (category == ColumnType.Index || category == ColumnType.Select || category == ColumnType.Grouping || category == ColumnType.Toggle)
			{
				zIndex += 1;
			}
		}

		if (!isBody)
		{
			zIndex += 1;
		}

		return zIndex;
	}

	private void CalcCssStyles()
	{
		var @fixed = IsFrozen(out var frozen, out var tail);
		var headZIndex = GetZaxisIndex(false);
		var bodyZIndex = GetZaxisIndex(true);
		var width = $"width:var(--{Id})";
		var left = $"left:var(--{Id}-l)";
		var right = $"right:var(--{Id}-r)";

		_calcHeadCssClass = new StringBuilder()
			.AddClass("e-dg__frozen", @fixed)
			.AddClass(_headerCellCssClass)
			.ToString();

		_calcHeadCssStyle = new StringBuilder()
			.AddStyle($"z-index:{headZIndex}", headZIndex.HasValue)
			.AddStyle(width)
			.AddStyle(left, frozen)
			.AddStyle(right, tail)
			.ToString();

		_calcBodyCssClass = new StringBuilder()
			.AddClass("e-dg__frozen", @fixed)
			.AddClass(_cellCssClass)
			.ToString();

		_calcBodyCssStyle = new StringBuilder()
			.AddStyle($"z-index:{bodyZIndex}", bodyZIndex.HasValue)
			.AddStyle(width)
			.AddStyle(left, frozen)
			.AddStyle(right, tail)
			.ToString();
	}
	#endregion

	#region
	public bool GetKeywords() => _keywords;

	public void SetKeywords(bool value) => _keywords = value;

	public bool GetHeadFilterable() => _headFilterable;

	public bool GetRowFilterable() => _rowFilterable;

	public bool GetDynamicFilterable() => _dynamicFilterable;

	public LogicalOperator GetLogical() => _logical;

	public void SetLogical(LogicalOperator value) => _logical = value;

	public RenderFragment<IDataGridFilterColumn>? GetFilterTemplate() => _filterTemplate;

	public Task ApplyFilterAsync(bool clear) => DataGrid.ApplyColumnFilter(this, clear);

	#endregion

	public int GetWidth() => _width ?? DataGrid.ColumnWidth;

	public int GetMinWidth() => _minWidth ?? 36;

	public int? GetMaxWidth() => _maxWidth;

	public void SetWidth(int? value) => _width = value;



	public IList<SelectItem<ComparisonOperator>> GetComparisons(Func<string, string> i18nT)
	{
		var comparators = new List<SelectItem<ComparisonOperator>>
		{
		   Convert(ComparisonOperator.Unset)
		};

		if (IsEnum)
		{
			comparators.Add(Convert(ComparisonOperator.Equal));
			comparators.Add(Convert(ComparisonOperator.NotEqual));
		}
		else if (IsEnumerable)
		{
			comparators.Add(Convert(ComparisonOperator.Contains));
			comparators.Add(Convert(ComparisonOperator.NotContains));
		}
		else if (IsString)
		{
			comparators.Add(Convert(ComparisonOperator.Contains));
			comparators.Add(Convert(ComparisonOperator.NotContains));
			comparators.Add(Convert(ComparisonOperator.StartsWith));
			comparators.Add(Convert(ComparisonOperator.EndsWith));
			comparators.Add(Convert(ComparisonOperator.IsEmpty));
			comparators.Add(Convert(ComparisonOperator.IsNotEmpty));
			comparators.Add(Convert(ComparisonOperator.Equal));
			comparators.Add(Convert(ComparisonOperator.NotEqual));
		}
		else if (IsNumeric || IsDateRelated)
		{
			comparators.Add(Convert(ComparisonOperator.Equal));
			comparators.Add(Convert(ComparisonOperator.NotEqual));
			comparators.Add(Convert(ComparisonOperator.GreaterThan));
			comparators.Add(Convert(ComparisonOperator.GreaterThanOrEqual));
			comparators.Add(Convert(ComparisonOperator.LessThan));
			comparators.Add(Convert(ComparisonOperator.LessThanOrEqual));
		}
		else
		{
			comparators.Add(Convert(ComparisonOperator.Equal));
			comparators.Add(Convert(ComparisonOperator.NotEqual));
		}

		if (_propertyNullable)
		{
			comparators.Add(Convert(ComparisonOperator.IsNull));
			comparators.Add(Convert(ComparisonOperator.IsNotNull));
		}

		return comparators;

		SelectItem<ComparisonOperator> Convert(ComparisonOperator value)
		{
			var config = value.ReadAttribute();
			var item = new SelectItem<ComparisonOperator>(value.ToString(), value, config.Symbol);

			if (_caseInsensitive)
			{
				item.Text = item.Text?.ToLowerInvariant();
			}

			if (!string.IsNullOrWhiteSpace(config.I18nKey))
			{
				item.Name = i18nT(config.I18nKey);
			}

			return item;
		}

	}

	public IList<SelectItem<string?>> GetBoolOrEnumPropertyItems(Func<string, string> i18nT)
	{
		if (_propertyValueType is not null && (IsEnum || IsBool))
		{
			var list = new List<SelectItem<string?>>();

			if (_propertyNullable)
			{
				list.Add(new(i18nT(EnjoyI18nKey.NullText), null, "?"));
			}

			var type = IsEnum ? _propertyValueType : typeof(BoolValue);
			foreach (Enum item in Enum.GetValues(type))
			{
				var config = item.ReadAttribute();
				if (!string.IsNullOrWhiteSpace(config.I18nKey))
				{
					var name = i18nT?.Invoke(config.I18nKey) ?? config.DisplayName ?? config.Description ?? item.ToString();
					list.Add(new(name, item.ToString(), config.Symbol));
				}
				else
				{
					var name = config.DisplayName ?? config.Description ?? item.ToString();
					list.Add(new(name, item.ToString(), config.Symbol));
				}
			}
			return list;
		}

		return Array.Empty<SelectItem<string?>>();
	}



	private RenderFragment RenderHeaderCellContent()
	{
		if (_headerTemplate is not null)
		{
			return _headerTemplate;
		}

		return new RenderFragment(b => b.AddContent(0, _title));
	}

	public RenderFragment RenderHeaderCell() => new(builder =>
	{
		if (!GetVisible())
			return;

		if (Children.Count > 0)
		{
			var depth = DataGrid.MaxDepth - _depth;
			builder
				.OpenHtmlElement("e-dgheader-group")
				.OpenHtmlElement("div")
				.SetAttribute("style", "font-weight: bold;")
				.SetContent(RenderHeaderCellContent())

				.CloseHtmlElement()
				.OpenHtmlElement("div")
				.SetAttribute("slot", "group")
				.SetAttribute("class", "e-dg__groupcols")
				.SetAttributeCase("style", $"height:calc(var(--e-dg__cell-height)*{depth});", "height:var(--e-dg__cell-height);", depth > 1)
				.SetContentForeach(Children, x => x.RenderHeaderCell())
				.CloseHtmlElement()
				.AddKey(Id)
				.CloseHtmlElement();
		}
		else
		{
			builder
				.OpenHtmlElement("e-dgheader-cell")
				.SetAttribute("class", _calcHeadCssClass)
				.SetAttribute("style", _calcHeadCssStyle);

			if (DataGrid.Reorderable && GetCategory() == ColumnType.Data)
			{
				builder
					.SetAttribute("data-tbl-id", DataGrid.Id)
					.SetAttribute("data-col-id", Id)
					.SetAttribute("data-effect", "reorder");
			}

			if (GetReorderable() || GetGroupable())
			{
				string? accepts = null;
				if (GetReorderable() && GetGroupable())
					accepts = "reorder,group";
				else if (GetReorderable())
					accepts = "reorder";
				else if (GetGroupable())
					accepts = "group";

				builder
					.OpenRazorComponent<MIcon>()
					.SetComponentParameter("draggable", "true")
					.SetComponentParameter(nameof(MIcon.Class), "mdi-18px e-dg__drag")
					.SetComponentParameter(nameof(MIcon.OnClickStopPropagation), true)
					.SetComponentFragment(nameof(MIcon.ChildContent), "mdi-drag")
					.SetComponentParameter("data-tbl-id", DataGrid.Id)
					.SetComponentParameter("data-col-id", Id)
					.SetComponentParameter("data-effect", "drag")
					.SetComponentParameterIf("data-accepts", accepts, !string.IsNullOrEmpty(accepts))
					.CloseComponent();
			}

			if (GetCategory() == ColumnType.Select)
			{
				builder
				 .OpenHtmlElement("e-dgcheckbox")
				 .SetAttribute("data-tbl-id", DataGrid.Id)
				 .SetAttribute("data-col-id", Id)
				 .SetAttribute("data-effect", "selectall")
				 .CloseComponent();
			}
			else
			{
				builder
					.OpenHtmlElement("div")
					.SetAttribute("style", "font-weight: bold;")
					.SetContent(RenderHeaderCellContent())
					.CloseElement();
			}

			if (GetSortable())
			{
				builder
					.OpenRazorComponent<MIcon>()
					.SetComponentParameter(nameof(MIcon.Class), "e-dg__colsort")
					.SetComponentParameter(nameof(MIcon.OnClickStopPropagation), true)
					.SetComponentParameter(nameof(MIcon.Size), new StringNumber(18))
					.SetComponentFragmentCase(nameof(MIcon.ChildContent), "mdi-arrow-down", "mdi-arrow-up", GetDirection() == SortDirection.Desc)
					.SetComponentParameter(nameof(MIcon.OnClick), EventCallback.Factory.Create<MouseEventArgs>(new(), SortCallback))
					.CloseComponent();

				if (DataGrid.MultiSort && GetDirection() != SortDirection.Unset)
				{
					builder
						.OpenHtmlElement("span")
						.SetAttribute("class", "e-dg__colsortno")
						.SetContent(DataGrid.GetSortIndex(this).ToString())
						.CloseElement();
				}
			}

			if (GetResizable())
			{
				//mdi-resize-bottom-right
				builder
					.OpenRazorComponent<MIcon>()
					.SetComponentParameter(nameof(MIcon.Class), "mdi-18px e-dg__resize")
					.SetComponentParameter(nameof(MIcon.OnClickStopPropagation), true)
					.SetComponentFragment(nameof(MIcon.ChildContent), "mdi-resize-bottom-right")
					.CloseRazorComponent()
					//
					.OpenHtmlElement("div")
					.SetAttribute("class", "e-dg__resizer")
					.SetAttribute("data-min-width", GetMinWidth())
					.SetAttribute("data-max-width", GetMaxWidth())
					.SetAttribute("data-tbl-id", DataGrid.Id)
					.SetAttribute("data-col-id", Id)
					.SetAttribute("data-effect", "resize")
					.SetEventStopPropagationAttribute("onclick", true)
					.CloseElement();
			}

			if (GetHeadFilterable())
			{
				builder
					.OpenRazorComponent<DataGridHeaderFilter>()
					.SetComponentParameter(nameof(DataGridHeaderFilter.DataGrid), DataGrid)
					.SetComponentParameter(nameof(DataGridHeaderFilter.Column), this)
					.CloseComponent();
			}

			builder
				.AddKey(Id)
				.CloseElement();
		}
	});

	public RenderFragment RenderHeaderFilter() => new(builder =>
	{
		if (!GetVisible())
			return;

		builder
			.OpenHtmlElement("e-dgrow-cell")
			.SetAttribute("justify", GetTextAlign().ToString().ToLower())
			.SetAttributeIf("class", "e-dg__frozen", IsFrozen())
			.SetAttribute("style", _calcHeadCssStyle);

		if (GetRowFilterable())
		{
			builder
				.OpenRazorComponent<DataGridRowFilter>()
				.SetComponentParameter(nameof(DataGridRowFilter.DataGrid), DataGrid)
				.SetComponentParameter(nameof(DataGridRowFilter.Column), this)
				.CloseComponent();
		}

		builder.CloseElement();
	});

	protected virtual RenderFragment? RenderBodyCellContent(DataGridRow<TItem> row) => null;

	internal RenderFragment RenderBodyCell(DataGridRow<TItem> row) => new(builder =>
	{
		builder
			.OpenHtmlElement("e-dgrow-cell")
			.SetAttribute("justify", GetTextAlign())
			.SetAttributeNotNull("class", _calcBodyCssClass)
			.SetAttributeNotNull("style", _calcBodyCssStyle)
			.SetAttributeIf("role", "gridcell", GetCategory() == ColumnType.Data)
			.SetAttribute("data-col-id", Id)
			.SetContent(RenderBodyCellContent(row), (int)GetCategory())
			.AddKey(Id)
			.CloseElement();
	});
}
