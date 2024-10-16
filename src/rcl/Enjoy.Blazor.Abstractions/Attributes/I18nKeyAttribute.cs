namespace Enjoy.Blazor.Abstractions;

/// <summary>
/// I18n键
/// </summary>
[AttributeUsage(AttributeTargets.Field | AttributeTargets.Property | AttributeTargets.Enum, AllowMultiple = false)]
public sealed class I18nKeyAttribute(string i18nKey) : Attribute
{
	/// <summary>
	/// 名称，Pascal case（帕斯卡命名）
	/// </summary>
	public string I18nKey { get; } = i18nKey;
}