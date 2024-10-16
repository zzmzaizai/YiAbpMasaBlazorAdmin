namespace Enjoy.Blazor.Components;

/// <summary>
/// 列分组组件，必须放置在 <see cref="EDataGrid{TItem}" />组件的<see cref="DataGridColumns{TItem}" />模板中
/// </summary>
/// <typeparam name="TItem"></typeparam>
[ParametersSettable]
public sealed partial class DataGridColumnGroup<TItem> : Components.DataGrid.Internal.DataGridColumn<TItem>
{
    /// <summary>
    /// 获取/设置 父列实例
    /// </summary>
    [CascadingParameter]
    public Components.DataGrid.Internal.DataGridColumn<TItem>? Parent
    {
        get => _parent;
        set => _parent = value;
    }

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
    /// 获取/设置 子列模板
    /// </summary>
    [Parameter]
    public RenderFragment? ChildContent
    {
        get => _columns;
        set => _columns = value;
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

    public DataGridColumnGroup() : base()
    {
        _headerAlign = DataTableHeaderAlign.Center;
    }

    public override ColumnType GetCategory() => ColumnType.Groups;
}
