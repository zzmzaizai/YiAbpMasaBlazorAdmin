namespace Enjoy.Blazor.Components.DataGrid.Internal;

public interface ITableColumn<TItem>: IDataGridColumn
{
    IReadOnlyList<ITableColumn<TItem>> Children { get; }

    void AddColumn(ITableColumn<TItem> column);

    void RemoveColumn(ITableColumn<TItem> column);

    void InsertColumn(ITableColumn<TItem> column, ITableColumn<TItem> target, int offset);

    bool SetParent(ITableColumn<TItem>? parent);

	ITableColumn<TItem>? GetParent();
}