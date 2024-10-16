namespace Enjoy.Blazor.Components;

/// <summary>
/// 
/// </summary>
/// <typeparam name="TItem"></typeparam>
public sealed class DataGridMouseEventArgs<TItem> : MouseEventArgs
{
	/// <summary>
	/// Retrieve the data bound to the row.
	/// </summary>
    public TItem? Data { get; }

    internal DataGridMouseEventArgs(MouseEventArgs option, TItem? data)
    {
        Data = data;
        Type = option.Type;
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

