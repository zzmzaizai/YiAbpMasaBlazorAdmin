namespace Enjoy.Blazor.Components;

/// <summary>
/// 
/// </summary>
/// <param name="column"></param>
/// <param name="oldOrder"></param>
public class DataGridColumnSortEventArgs((string? Key, string? Title) column, SortDirection oldOrder)
{
	/// <summary>
	/// 
	/// </summary>
	public string? ColumnKey { get; } = column.Key;

	/// <summary>
	/// 
	/// </summary>
	public string? ColumnTitle { get; } = column.Title;

	/// <summary>
	/// 
	/// </summary>
	public SortDirection OldOrder { get; } = oldOrder;
}
