namespace Enjoy.Blazor.Components;

/// <summary>
/// Row rendering callback event parameters.
/// </summary>
public sealed class DataGridRowRenderEventArgs<TItem>
{
    internal DataGridRowRenderEventArgs(TItem item)
    {
        Data = item ?? throw new NullReferenceException(nameof(Data));
    }

	/// <summary>
	/// The data item represented by the current row.
	/// </summary>
	[NotNull]
    public TItem Data { get; }

	/// <summary>
	/// Indicate whether the current data row is expandable
	/// </summary>
	public bool Expandable { get; set; }

	/// <summary>
	/// The class style of the current data row.
	/// </summary>
	public string? CssClass { get; set; }

	/// <summary>
	/// The style of the current data row.
	/// </summary>
	public string? CssStyle { get; set; }
}
