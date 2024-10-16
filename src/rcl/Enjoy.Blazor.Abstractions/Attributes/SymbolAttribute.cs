namespace Enjoy.Blazor.Abstractions;

/// <summary>
/// 符号
/// </summary>
[AttributeUsage(AttributeTargets.Field | AttributeTargets.Property | AttributeTargets.Enum, AllowMultiple = false)]
public sealed class SymbolAttribute(string symbol) : Attribute
{
	/// <summary>
	/// 符号值
	/// </summary>
	public string Symbol { get; } = symbol;
}