namespace Enjoy.Blazor.Components.Internal;

public sealed class Defer : ComponentBase, IRefreshState
{
	[Parameter]
	public RenderFragment? ChildContent { get; set; }

	protected override void BuildRenderTree(RenderTreeBuilder builder)
	{
		builder.AddContent(0, ChildContent);
	}

	public Task RefreshStateAsync() => InvokeAsync(StateHasChanged);

	public EventCallback CreateEventCallback(Func<Task> callback) => EventCallback.Factory.Create(this, callback);

	public EventCallback<TValue> CreateEventCallback<TValue>(Action<TValue> callback) => EventCallback.Factory.Create(this, callback);

	public EventCallback CreateEventCallback(Action callback) => EventCallback.Factory.Create(this, callback);
}
