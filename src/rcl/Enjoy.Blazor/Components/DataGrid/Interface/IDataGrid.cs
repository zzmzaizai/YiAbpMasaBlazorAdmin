namespace Enjoy.Blazor.Components.DataGrid.Internal;

public interface IDataGrid
{
	string Id { get; }

	bool IsDark { get; }

	bool IsCardView { get; }

	bool IsTreeTable { get; }

	string I18nT(string key);

	CultureInfo Culture { get; }

	string? Locate { get; }

	int ColumnWidth { get; }

	string DateFormat { get; }

	string TimeFormat { get; }

	LogicalOperator Logical { get; }

	int MaxDepth { get; }

	bool Reorderable { get; }

	bool MultiSort { get; }

	int Skip { get; }

	Task RefreshAsync(bool reset);

	Task ApplyColumnFilter(IDataGridColumn filter, bool clear = false);

	int GetSortIndex(IDataGridColumn column);

	Task Sort(IDataGridColumn column);
}