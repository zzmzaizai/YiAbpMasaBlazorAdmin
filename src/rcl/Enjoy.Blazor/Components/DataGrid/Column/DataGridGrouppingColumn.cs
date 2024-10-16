namespace Enjoy.Blazor.Components;

internal class DataGridGrouppingColumn<TItem> : DataGridColumn<TItem>
{
    public DataGridGrouppingColumn(IDataGrid<TItem> component, string groupingColumnId) : base()
    {
		GroupingColumnId = groupingColumnId;
        DataGrid = component;
        _width = 36;
        _align = DataTableHeaderAlign.Center;
        _fixed = true;
        _tail = false;

        OnInitialized();
    }

    public override ColumnType GetCategory() => ColumnType.Grouping;
}
