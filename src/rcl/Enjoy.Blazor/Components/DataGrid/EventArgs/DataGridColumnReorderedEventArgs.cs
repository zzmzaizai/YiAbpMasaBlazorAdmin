namespace Enjoy.Blazor.Components;

/// <summary>
/// 
/// </summary>
/// <param name="column"></param>
/// <param name="oldIndex"></param>
/// <param name="newIndex"></param>
public class DataGridColumnReorderedEventArgs((string? Key, string? Title) column, int oldIndex, int newIndex)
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
	public int OldIndex { get; private set; } = oldIndex;

	/// <summary>
	/// 
	/// </summary>
	public int NewIndex { get; private set; } = newIndex;
}
