namespace Enjoy.Blazor.Components.DataGrid.Internal;

/// <summary>
/// DataGridColumn data context, used for customizing editing content.
/// </summary>
/// <typeparam name="TItem"></typeparam>
/// <typeparam name="TValue"></typeparam>
/// <param name="added">Is there any newly added data.</param>
/// <param name="model">Row data instance.</param>
/// <param name="getter"></param>
/// <param name="setter"></param>
public class DataGridColumnEditContext<TItem, TValue>(bool added, TItem model, Func<TItem, TValue> getter, Action<TItem, TValue> setter)
{
    private readonly Func<TItem, TValue> _getter = getter;
    private readonly Action<TItem, TValue> _setter = setter;

	/// <summary>
	/// Is there any newly added data.
	/// </summary>
	public bool Added { get; } = added;

	/// <summary>
	/// Row data instance.
	/// </summary>
	[NotNull]
    public TItem Row { get; } = model ?? throw new ArgumentNullException(nameof(model));

	/// <summary>
	/// The current bound field data instance.
	/// </summary>
	public TValue Value
    {
        get => _getter(Row);
        set => _setter(Row, value);
    }
}