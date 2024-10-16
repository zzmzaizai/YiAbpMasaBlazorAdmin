namespace Enjoy.Blazor.Components;

/// <summary>
/// 
/// </summary>
/// <typeparam name="TItem"></typeparam>
public sealed class DataGridRowMouseEventArgs<TItem> : MouseEventArgs
{
	/// <summary>
	/// Retrieve the data bound to the row.
	/// </summary>
	[NotNull]
    public TItem Data { get; }

	/// <summary>
	/// 
	/// </summary>
	public string? ColumnKey { get; }

	/// <summary>
	/// 
	/// </summary>
	public string? ColumnTitle { get; }

	/// <summary>
	/// 
	/// </summary>
	/// <param name="data"></param>
	/// <param name="option"></param>
	/// <param name="column"></param>
	/// <exception cref="ArgumentNullException"></exception>
	internal DataGridRowMouseEventArgs(TItem data, DataGridRowClickOption option,DataGridColumn<TItem>? column)
    {
        Data = data ?? throw new ArgumentNullException(nameof(data));
		ColumnKey = column?.GetKey();
		ColumnTitle = column?.GetTitle();
		Type = option.Type ?? string.Empty;
        AltKey = option.AltKey;
        Button = option.Button;
        Buttons = option.Buttons;
        ClientX = option.ClientX;
        ClientY = option.ClientY;
        CtrlKey = option.CtrlKey;
        Detail = option.Detail;
        MetaKey = option.MetaKey;
        OffsetX = option.OffsetX;
        OffsetY = option.OffsetY;
        ScreenX = option.ScreenX;
        ScreenY = option.ScreenY;
        ShiftKey = option.ShiftKey;
    }
}

