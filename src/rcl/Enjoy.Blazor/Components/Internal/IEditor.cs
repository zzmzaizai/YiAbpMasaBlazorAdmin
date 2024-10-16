namespace Enjoy.Blazor.Components.Internal;

public interface IEditor<TItem>
{
	bool IsAdd { get; }

	[NotNull]
	TItem? Model { get; }
}