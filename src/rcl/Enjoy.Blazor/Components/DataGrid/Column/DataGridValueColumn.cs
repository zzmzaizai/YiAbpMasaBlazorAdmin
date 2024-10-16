using System.ComponentModel;

namespace Enjoy.Blazor.Components;

/// <summary>
/// 数据列组件，必须放置在 <see cref="EDataGrid{TItem}" />组件Column 模板中
/// </summary>
/// <typeparam name="TItem">数据对象类型</typeparam>
public abstract partial class DataGridValueColumn<TItem> : DataGridColumn<TItem>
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
    /// 获取/设置 绑定属性名称
    /// </summary>
    [Parameter]
    public string? PropertyName
    {
        get => _propertyName;
        set => _propertyName = value;
    }

    /// <summary>
    /// 获取/设置 当前数据类型
    /// </summary>
    [Parameter]
    public Type? PropertyType
    {
        get => _propertyType;
        set => _propertyType = value;
    }

    /// <summary>
    /// 获取/设置 当前列是否可配置，默认为 false。
    /// </summary>
    [Parameter]
    public bool Settable
    {
        get => _settable;
        set => _settable = value;
    }

    /// <summary>
    /// 获取/设置 父列实例
    /// </summary>
    [CascadingParameter]
    public DataGridColumn<TItem>? Parent
    {
        get => _parent;
        set => _parent = value;
    }

    /// <summary>
    /// 获取/设置 当前列是否可见，默认为 true
    /// </summary>
    [Parameter]
    public bool Visible
    {
        get => _visible;
        set => _visible = value;
    }

    /// <summary>
    /// 获取/设置 是否支持冻结，默认不冻结。
    /// </summary>
    [Parameter]
    public bool Fixed
    {
        get => _fixed;
        set => _fixed = value;
    }

    /// <summary>
    /// 获取/设置 指示是否尾部冻结，默认不冻结。
    /// </summary>
    [Parameter]
    public bool Tail
    {
        get => _tail;
        set => _tail = value;
    }

    /// <summary>
    /// 获取/设置 数据单元格样式
    /// </summary>
    [Parameter]
    public string? CellCssClass
    {
        get => _cellCssClass;
        set => _cellCssClass = value;
    }

    /// <summary>
    /// 获取/设置 表头单元格样式
    /// </summary>
    [Parameter]
    public string? HeaderCellCssClass
    {
        get => _headerCellCssClass;
        set => _headerCellCssClass = value;
    }

    /// <summary>
    /// 获取/设置 表头模板
    /// </summary>
    [Parameter]
    public RenderFragment? HeaderTemplate
    {
        get => _headerTemplate;
        set => _headerTemplate = value;
    }

    /// <summary>
    /// 获取 业务标识，用户自定义使用
    /// </summary>
    [Parameter]
    public string? Key
    {
        get => _key;
        set => _key = value;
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
    /// 获取/设置 是否省略显示
    /// </summary>
    [Parameter]
    public bool Truncate
    {
        get => _truncate;
        set => _truncate = value;
    }

    /// <summary>
    /// 获取/设置 是否支持调整列宽，默认为 false。
    /// </summary>
    [Parameter]
    public bool Resizable
    {
        get => _resizable;
        set => _resizable = value;
    }

    /// <summary>
    /// 获取/设置 是否支持重排序，默认为 false。
    /// </summary>
    [Parameter]
    public bool Reorderable
    {
        get => _reorderable;
        set => _reorderable = value;
    }

    /// <summary>
    /// 获得/设置 格式化字符串 如时间类型设置 yyyy-MM-dd
    /// </summary>
    [Parameter]
    public string? Locale
    {
        get => _locale;
        set => _locale = value;
    }

    /// <summary>
    /// 获得/设置 格式化字符串 如时间类型设置 yyyy-MM-dd
    /// </summary>
    [Parameter]
    public string? FormatString
    {
        get => _formatString;
        set => _formatString = value;
    }

    /// <summary>
    /// 获取/设置 指示当前 <see cref="DataGridValueColumn{TItem}"/> 是否支持筛选，默认为 true。
    /// </summary>
    [Parameter]
    public bool Keywords
    {
        get => _keywords;
        set => _keywords = value;
    }

    /// <summary>
    /// 获取/设置 指示当前 <see cref="DataGridValueColumn{TItem}"/> 是否支持筛选，默认为 true。
    /// </summary>
    [Parameter]
    public bool RowFilterable
    {
        get => _rowFilterable;
        set => _rowFilterable = value;
    }

    /// <summary>
    /// 获取/设置 指示当前 <see cref="DataGridValueColumn{TItem}"/> 是否支持筛选，默认为 true。
    /// </summary>
    [Parameter]
    public bool HeadFilterable
    {
        get => _headFilterable;
        set => _headFilterable = value;
    }

    /// <summary>
    /// 获取/设置 指示当前 <see cref="DataGridValueColumn{TItem}"/> 是否支持筛选，默认为 true。
    /// </summary>
    [Parameter]
    public bool DynamicFilterable
    {
        get => _dynamicFilterable;
        set => _dynamicFilterable = value;
    }

    /// <summary>
    /// 获取/设置 指示当前 <see cref="DataGridValueColumn{TItem}"/> 是否不区分大小写，默认为 true。
    /// </summary>
    [Parameter]
    public bool CaseInsensitive
    {
        get => _caseInsensitive;
        set => _caseInsensitive = value;
    }

    /// <summary>
    /// 获取/设置 筛选内容模板
    /// </summary>
    [Parameter]
    public RenderFragment<IDataGridFilterColumn>? FilterTemplate
    {
        get => _filterTemplate;
        set => _filterTemplate = value;
    }

    /// <summary>
    /// 获取/设置 逻辑运算操作符
    /// </summary>
    [Parameter]
    public LogicalOperator DefaultLogic
    {
        get => _logical;
        set => _logical = value;
    }

    /// <summary>
    /// 获取/设置 是否支持分组
    /// </summary>
    [Parameter]
    public bool Groupable
    {
        get => _groupable;
        set => _groupable = value;
    }

    /// <summary>
    /// 获取/设置 是否支持排序
    /// </summary>
    [Parameter]
    public bool Sortable
    {
        get => _sortable;
        set => _sortable = value;
    }

    /// <summary>
    /// 获取/设置 当前列数据排序方式
    /// </summary>
    [Parameter]
    public SortDirection Order
    {
        get => _direction;
        set => _direction = value;
    }

    [Parameter]
    [Description("细节属性控制")]
    public Action<DataGridColumnInitProps>? InitProps
    {
        get => _initProps;
        set => _initProps = value;
    }

    public DataGridValueColumn() : base()
    {
        _rowFilterable = true;
        _headFilterable = true;
        _dynamicFilterable = true;
        _keywords = true;
    }

    protected override void OnInitialized()
    {
        //初始化绑定属性
        if (!string.IsNullOrEmpty(_propertyName))
        {
            _propertyType ??= PropertyAccess.GetPropertyType(typeof(TItem), _propertyName);
        }

        base.OnInitialized();
    }

	public virtual string? GetStringValue(TItem data) => null;
}
