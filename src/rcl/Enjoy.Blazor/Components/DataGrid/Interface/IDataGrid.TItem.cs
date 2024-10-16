namespace Enjoy.Blazor.Components.DataGrid.Internal;

public interface IDataGrid<TItem> : IDataGrid, IAuthority
{
	string? FilterKeywords { get; }

	FilterCondition RootFilterCondition { get; }

	IReadOnlyList<DataGridColumn<TItem>> LeafColumns { get; }

	IReadOnlyList<DataGridColumn<TItem>> GroupingColumns { get; }

	IReadOnlyList<IDataGridColumn> FilterableColumns { get; }

	RenderFragment<TItem>? ExpandTemplate { get; }

	Action<DataGridRowRenderEventArgs<TItem>>? OnBeforeRowRender { get; }

	void Add(DataGridColumn<TItem> column);

	void UpdateFilterKeywords(string? value);

	Task UpdateValue();

	/// <summary>
	/// When expanding the tree, load child nodes
	/// </summary>
	/// <param name="context"></param>
	/// <returns></returns>
	Task LoadChildren(DataGridRowContext<TItem> context);

	Task HandleOnSaveInlineEdit(DataGridRow<TItem> row);

	Task HandleOnActionClick(MouseEventArgs e, MButton button, DataGridRow<TItem>? row);
}