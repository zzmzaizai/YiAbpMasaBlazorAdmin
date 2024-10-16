using System.ComponentModel;

namespace Enjoy.Blazor.Abstractions;

/// <summary>
/// 布尔类型枚举
/// </summary>
public enum BoolValue
{
    /// <summary>
    /// 假
    /// </summary>
    [Description("假")]
    [I18nKey("$Enjoy.BoolValue.FalseText")]
    False = 0,

    /// <summary>
    /// 真
    /// </summary>
    [Description("真")]
    [I18nKey("$Enjoy.BoolValue.TrueText")]
    True = 1,
}