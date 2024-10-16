namespace Enjoy.Blazor.Options;

public sealed class ValueRef<TItem>
{
	public ValueRef()
	{
	}

	public ValueRef(TItem? value)
	{
		Value = value;
	}

	public TItem? Value { get; set; }
}