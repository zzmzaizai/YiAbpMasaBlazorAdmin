using System.ComponentModel;

namespace Enjoy.Blazor.Components.DataGrid.Internal;

[EditorBrowsable(EditorBrowsableState.Never)]
public sealed class DataGridRowForm : MForm, IRefreshState
{
	protected override void BuildRenderTree(RenderTreeBuilder builder)
	{
		builder
			.RazorComponent<CascadingValue<MForm>>(form => form
				.SetComponentParameter(nameof(CascadingValue<MForm>.Value), this)
				.SetComponentParameter(nameof(CascadingValue<MForm>.IsFixed), true)
				.SetComponentFragment(nameof(CascadingValue<MForm>.ChildContent), x => x
					.RazorComponent<CascadingValue<EditContext>>(ctx => ctx
						.SetComponentParameter(nameof(CascadingValue<EditContext>.Value), EditContext)
						.SetComponentParameter(nameof(CascadingValue<EditContext>.IsFixed), true)
						.SetComponentFragment(nameof(CascadingValue<EditContext>.ChildContent), ChildContent?.Invoke(new(EditContext!, this))))
					)
				);
	}

	public Task RefreshStateAsync() => InvokeStateHasChangedAsync();
}
