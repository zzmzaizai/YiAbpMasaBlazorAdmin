namespace Enjoy.Blazor.Components;

/// <summary>
/// 
/// </summary>
/// <param name="column"></param>
/// <param name="width"></param>
public class DataGridColumnResizedEventArgs((string? Key, string? Title) column, double width)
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
	public double Width { get; } = width;
}
