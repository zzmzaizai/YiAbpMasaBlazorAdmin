namespace Enjoy.Blazor.Abstractions;

/// <summary>
/// A universal object used in components to transmit data, supporting a tree structure.
/// </summary>
/// <typeparam name="TValue"></typeparam>
public sealed class DataNode<TValue>
{
    public DataNode(string name, TValue value)
    {
        Name = name;
        Value = value;
    }

    public DataNode(string name, TValue value, string? text)
    {
        Name = name;
        Value = value;
        Text = text;
    }

    public string Name { get; set; }

    public TValue Value { get; set; }

    public string? Text { get; set; }

	public bool? Expanded { get; set; }

	public bool? Selected { get; set; }

	public bool? Disabled { get; set; }

	public ICollection<DataNode<TValue>>? Children { get; set; }

}