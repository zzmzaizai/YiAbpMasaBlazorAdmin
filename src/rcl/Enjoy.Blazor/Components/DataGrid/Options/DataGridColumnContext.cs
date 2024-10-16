namespace Enjoy.Blazor.Components.DataGrid.Internal;

/// <summary>
/// DataGridColumn data context, used for customizing display content.
/// </summary>
public class DataGridColumnContext<TItem, TValue>(TItem model, TValue value)
{
	/// <summary>
	/// Row data instance.
	/// </summary>
	[NotNull]
    public TItem Row { get; } = model ?? throw new ArgumentNullException(nameof(model));

	/// <summary>
	/// The current bound field data instance.
	/// </summary>
	public TValue Value { get; } = value;
}