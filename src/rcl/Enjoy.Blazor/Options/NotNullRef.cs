namespace Enjoy.Blazor.Options;

public sealed class NotNullRef<TItem>(TItem value)
{
	[NotNull]
	public TItem Value { get; } = value ?? throw new ArgumentNullException(nameof(value));
}