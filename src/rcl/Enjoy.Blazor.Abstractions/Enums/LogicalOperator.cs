using System.ComponentModel;

namespace Enjoy.Blazor.Abstractions;

/// <summary>
/// 逻辑运算符
/// </summary>
public enum LogicalOperator
{
    /// <summary>
    /// 或者
    /// </summary>
    [Description("或者")]
    [Symbol("&&")]
    [I18nKey("$Enjoy.LogicalOperator.OrText")]
	Or = 0,

    /// <summary>
    /// 并且
    /// </summary>
    [Description("并且")]
    [Symbol("||")]
    [I18nKey("$Enjoy.LogicalOperator.AndText")]
	And = 1,
}