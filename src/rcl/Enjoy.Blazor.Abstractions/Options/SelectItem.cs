namespace Enjoy.Blazor.Abstractions;

/// <summary>
/// 选择项
/// </summary>
/// <typeparam name="TValue"></typeparam>
public sealed class SelectItem<TValue>
{
    public SelectItem(string name, TValue value)
    {
        Name = name;
        Value = value;
    }

    public SelectItem(string name, TValue value, string? text)
    {
        Name = name;
        Value = value;
        Text = text;
    }

    /// <summary>
    /// 获得 名称
    /// </summary>
    public string Name { get; set; }

    /// <summary>
    /// 获得 值
    /// </summary>
    public TValue Value { get; set; }

    /// <summary>
    /// 获得 描述
    /// </summary>
    public string? Text { get; set; }
}