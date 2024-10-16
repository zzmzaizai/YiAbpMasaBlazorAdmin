using System.Collections.Concurrent;
using System.ComponentModel;
using System.Reflection;

namespace Enjoy.Blazor.Abstractions;

/// <summary>
/// 枚举扩展方法
/// </summary>
public static class EnumExtensions
{
    static readonly ConcurrentDictionary<Enum, AttributeConfig> _caches = new();

    /// <summary>
    /// 获得 属性配置信息
    /// </summary>
    /// <param name="value"></param>
    /// <returns></returns>
    public static AttributeConfig ReadAttribute(this Enum value)
    {
        if (_caches.TryGetValue(value, out var cacheValue))
        {
            return cacheValue;
        }

        var fieldInfo = value.GetType().GetFields().FirstOrDefault(p => p.Name == value.ToString());
        if (fieldInfo != null)
        {
            var displayName = fieldInfo.GetCustomAttribute<DisplayNameAttribute>(true)?.DisplayName;
            var description = fieldInfo.GetCustomAttribute<DescriptionAttribute>(true)?.Description;
            var i18nKey = fieldInfo.GetCustomAttribute<I18nKeyAttribute>(true)?.I18nKey;
            var symbol = fieldInfo.GetCustomAttribute<SymbolAttribute>(true)?.Symbol;
            var mappers = fieldInfo
                .GetCustomAttributes<MapperAttribute>(true)?
                .ToDictionary(x => x.Key, x => x.Value);

            var config = new AttributeConfig(displayName, description, i18nKey, symbol, mappers);
            _caches.TryAdd(value, config);

            return config;
        }

        return new AttributeConfig();
    }

    /// <summary>
    /// 转换成枚举值
    /// </summary>
    /// <typeparam name="TEnum">枚举类型</typeparam>
    /// <param name="value">转换目标</param>
    /// <param name="result">转换结果</param>
    /// <returns></returns>
    public static bool TryParseToEnum<TEnum>(object? value, out TEnum result) where TEnum : struct, Enum
    {
        result = default;

        if (value is null)
        {
            return false;
        }

        if (Enum.TryParse(value.ToString(), out TEnum @enum))
        {
            result = @enum;
            return true;
        }
        else
        {
            return false;
        }
    }
}
