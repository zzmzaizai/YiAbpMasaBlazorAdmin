namespace Enjoy.Blazor.Components.Internal;

/// <summary>
/// Interface for components that need to be able to manually refresh their state.
/// </summary>
public interface IRefreshState : IComponent
{
	/// <summary>
	/// Manually notify the component that its status has changed. Where applicable, this will result in the component being re rendered.
	/// </summary>
	/// <returns></returns>
	Task RefreshStateAsync();

	/// <summary>
	/// Manually notify the component that its status has changed. Where applicable, this will result in the component being re rendered.
	/// </summary>
	/// <typeparam name="TValue"></typeparam>
	/// <param name="value"></param>
	/// <returns></returns>
	Task RefreshStateAsync<TValue>(TValue value) => RefreshStateAsync(value);
}