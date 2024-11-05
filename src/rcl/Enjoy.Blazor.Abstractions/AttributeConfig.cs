namespace Enjoy.Blazor.Abstractions;

/// <summary>
/// 属性配置
/// </summary>
/// <param name="DisplayName"></param>
/// <param name="Description"></param>
/// <param name="I18nKey"></param>
/// <param name="Symbol"></param>
/// <param name="Mappers"></param>
public record AttributeConfig(string? DisplayName, string? Description, string? I18nKey, string? Symbol, IReadOnlyDictionary<string, string?>? Mappers)
{
    /// <summary>
    /// 
    /// </summary>
    public AttributeConfig() : this(null, null, null, null, null) { }

    public string? this[string key]
    {
        get
        {
            if (Mappers is null)
            {
                return null;
            }

            if (Mappers.TryGetValue(key, out var value))
            {
                return value;
            }

            return null;
        }
    }
}