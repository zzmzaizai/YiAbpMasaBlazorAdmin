namespace Enjoy.Blazor.Options;

public sealed class NotifyEventArgs : EventArgs
{
  public string? Notify { get; set; }
}

//Custom event
[EventHandler("one_notify", typeof(NotifyEventArgs), true, true)]
public static class EventHandlers
{
}