namespace Enjoy.Blazor.Components;

/// <summary>
/// 序号列组件，必须放置在 <see cref="EDataGrid{TItem}" />组件Column 模板中
/// </summary>
/// <typeparam name="TItem">数据对象类型</typeparam>
[ParametersSettable]
public partial class DataGridIndexColumn<TItem> : DataGridColumn<TItem>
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
    /// 获取/设置 是否支持调整列宽，默认为 false。
    /// </summary>
    [Parameter]
    public bool Resizable
    {
        get => _resizable;
        set => _resizable = value;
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

    public DataGridIndexColumn() : base()
    {
        _align = DataTableHeaderAlign.Center;
        _headerAlign = DataTableHeaderAlign.Center;
        _resizable = true;
        _fixed = true;
        _tail = false;
    }

    public override ColumnType GetCategory() => ColumnType.Index;

	protected override RenderFragment RenderBodyCellContent(DataGridRow<TItem> row) => new(builder =>
	{
		if (row.Context.Adding)
		{
			builder.SetContent("+");
		}
		else if (DataGrid.IsTreeTable)
		{
			builder.SetContent($"{row.Context.Level}.{row.Context.Index + 1}");
		}
		else
		{
			builder.SetContent($"{DataGrid.Skip + row.Context.Index + 1}");
		}
	});
}
