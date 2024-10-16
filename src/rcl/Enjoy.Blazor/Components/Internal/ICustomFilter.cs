namespace Enjoy.Blazor.Components.Internal;

/// <summary>
/// Custom filter interface.
/// </summary>
/// <typeparam name="TItem"></typeparam>
public interface ICustomFilter<TItem>
{
	/// <summary>
	/// Retrieve filtering criteria based on attribute names.
	/// </summary>
	/// <typeparam name="TValue">The type of value being filtered.</typeparam>
	/// <param name="name">The name of the property.</param>
	/// <returns></returns>
	IFilterCondition<TValue?> Key<TValue>(string name);

	/// <summary>
	/// Retrieve filtering criteria based on attribute names.
	/// </summary>
	/// <typeparam name="TValue">The type of value being filtered.</typeparam>
	/// <param name="name">The name of the property.</param>
	/// <param name="suffix">Suffix is used when setting multiple filtering criteria for the same name.</param>
	/// <returns></returns>
	IFilterCondition<TValue?> Key<TValue>(string name, string? suffix);

	/// <summary>
	/// Obtain filtering criteria based on property expressions.
	/// </summary>
	/// <typeparam name="TValue">The type of value being filtered.</typeparam>
	/// <param name="expression">property expression</param>
	/// <returns></returns>
	IFilterCondition<TValue?> Key<TValue>(Expression<Func<TItem, TValue>> expression);

	/// <summary>
	/// Obtain filtering criteria based on property expressions.
	/// </summary>
	/// <typeparam name="TValue">The type of value being filtered.</typeparam>
	/// <param name="expression">property expression</param>
	/// <param name="suffix">Suffix is used when setting multiple filtering criteria for the same name.</param>
	/// <returns></returns>
	IFilterCondition<TValue?> Key<TValue>(Expression<Func<TItem, TValue>> expression, string? suffix);

	/// <summary>
	/// I18n translate.
	/// </summary>
	/// <param name="key">i18n translate key</param>
	/// <returns></returns>
	string I18nT(string key);

	/// <summary>
	/// Reset the filtering form (without triggering filtering).
	/// </summary>
	EventCallback Reset();

	/// <summary>
	/// Apply filtering.
	/// </summary>
	EventCallback Apply();

	/// <summary>
	/// Clear the filter.
	/// </summary>
	EventCallback Clear();
}