namespace Enjoy.Blazor.Components.Internal;

/// <summary>
/// The filter condition
/// </summary>
/// <typeparam name="TValue"></typeparam>
public interface IFilterCondition<TValue>
{
	/// <summary>
	/// The value to filter
	/// </summary>
	TValue? Value { get; set; }

	/// <summary>
	/// Whether to ignore case
	/// </summary>
	bool? CaseInsensitive { get; set; }

	/// <summary>
	/// The comparison operator
	/// </summary>
	ComparisonOperator Comparison { get; set; }

	/// <summary>
	/// Whether the condition is active
	/// </summary>
	/// <returns></returns>
	bool IsActive();

	/// <summary>
	/// Whether the condition is no need to set value
	/// </summary>
	/// <returns></returns>
	bool IsNoNeedToSetValue();

	/// <summary>
	/// Reset the condition
	/// </summary>
	void Reset();
}