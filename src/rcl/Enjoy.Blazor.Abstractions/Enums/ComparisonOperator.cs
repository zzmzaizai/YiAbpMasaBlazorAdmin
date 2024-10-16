using System.ComponentModel;

namespace Enjoy.Blazor.Abstractions;

/// <summary>
/// 比较运算符
/// </summary>
public enum ComparisonOperator
{
    /// <summary>
    /// 未设置
    /// </summary>
    [Description("未设置")]
    [Symbol("?")]
    [I18nKey("$Enjoy.ComparisonOperator.UnsetText")]
    Unset = 0,

    /// <summary>
    /// 如果当前值等于指定值，则满足。
    /// </summary>
    [Description("等于")]
    [Symbol("=")]
    [I18nKey("$Enjoy.ComparisonOperator.EqualText")]
	Equal = 1,

    /// <summary>
    /// 如果当前值不等于指定值，则满足。
    /// </summary>
    [Description("不等于")]
    [Symbol("≠")]
    [I18nKey("$Enjoy.ComparisonOperator.NotEqualText")]
	NotEqual = 2,

    /// <summary>
    /// 如果当前值小于指定值，则满足。
    /// </summary>
    [Description("小于")]
    [Symbol("<")]
    [I18nKey("$Enjoy.ComparisonOperator.LessThanText")]
	LessThan = 3,

    /// <summary>
    /// 如果当前值小于或等于指定值，则满足。
    /// </summary>
    [Description("小于等于")]
    [Symbol("≤")]
    [I18nKey("$Enjoy.ComparisonOperator.LessThanOrEqualText")]
	LessThanOrEqual = 4,

    /// <summary>
    /// 如果当前值大于指定值，则满足。
    /// </summary>
    [Description("大于")]
    [Symbol(">")]
    [I18nKey("$Enjoy.ComparisonOperator.GreaterThanText")]
	GreaterThan = 5,

    /// <summary>
    /// 如果当前值大于或等于指定值，则满足。
    /// </summary>
    [Description("大于等于")]
    [Symbol("≥")]
    [I18nKey("$Enjoy.ComparisonOperator.GreaterThanOrEqualText")]
	GreaterThanOrEqual = 6,

    /// <summary>
    /// 如果当前值为null，则满足。
    /// </summary>
    [Description("是空值")]
    [Symbol("=∅")]
    [I18nKey("$Enjoy.ComparisonOperator.IsNullText")]
	IsNull = 7,

    /// <summary>
    /// 如果当前值不为null，则满足。
    /// </summary>
    [Description("不是空值")]
    [Symbol("≠∅")]
    [I18nKey("$Enjoy.ComparisonOperator.IsNotNullText")]
	IsNotNull = 8,

    /// <summary>
    /// 如果当前值包含指定值，则满足。
    /// </summary>
    [Description("包含")]
    [Symbol("*A*")]
    [I18nKey("$Enjoy.ComparisonOperator.ContainsText")]
	Contains = 9,

    /// <summary>
    /// 如果当前值不包含指定值，则满足。
    /// </summary>
    [Description("不包含")]
    [Symbol("≠*A*")]
    [I18nKey("$Enjoy.ComparisonOperator.NotContainsText")]
	NotContains = 10,

    /// <summary>
    /// 如果当前值在指定集合中，则满足。
    /// </summary>
    [Description("被包含")]
    [Symbol("A*A")]
    [I18nKey("$Enjoy.ComparisonOperator.InText")]
	In = 11,

    /// <summary>
    /// 如果当前值不在指定集合中，则满足。
    /// </summary>
    [Description("未被包含")]
    [Symbol("≠A*A")]
    [I18nKey("$Enjoy.ComparisonOperator.NotInText")]
	NotIn = 12,

    /// <summary>
    /// 如果当前值为 <see cref="string.Empty"/>，则满足。
    /// </summary>
    [Description("是空字符串")]
    [Symbol("=\"_\"")]
    [I18nKey("$Enjoy.ComparisonOperator.IsEmptyText")]
	IsEmpty = 13,

    /// <summary>
    /// 如果当前值不为 <see cref="string.Empty"/>，则满足。
    /// </summary>
    [Description("不是空字符串")]
    [Symbol("≠\"_\"")]
    [I18nKey("$Enjoy.ComparisonOperator.IsNotEmptyText")]
	IsNotEmpty = 14,

    /// <summary>
    /// 如果当前值以指定值开始，则满足。
    /// </summary>
    [Description("头匹配")]
    [Symbol("A**")]
    [I18nKey("$Enjoy.ComparisonOperator.StartsWithText")]
	StartsWith = 15,

    /// <summary>
    /// 如果当前值以指定值结束，则满足。
    /// </summary>
    [Description("尾匹配")]
    [Symbol("**A")]
    [I18nKey("$Enjoy.ComparisonOperator.EndsWithText")]
	EndsWith = 16,
}