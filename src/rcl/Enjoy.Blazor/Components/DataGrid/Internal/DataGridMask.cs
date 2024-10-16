using System.ComponentModel;

namespace Enjoy.Blazor.Components.DataGrid.Internal;

[EditorBrowsable(EditorBrowsableState.Never)]
public sealed class DataGridMask: ComponentBase
{
	private bool _open = true;

	protected override void BuildRenderTree(RenderTreeBuilder builder)
	{
		builder
			.OpenHtmlElement("e-overlay")
			.SetTag("open", _open)
			.SetTag("prevent-scroll")
			.SetTag("prevent-event")
			.SetAttribute("opacity", 0)
			//
			.OpenHtmlElement("e-busy")
			.SetTag("active")
			.SetAttribute("delay", 16)
			.SetAttribute("size", "L")
			.CloseHtmlElement()
			//
			.CloseElement();
	}

	internal async Task CloseAsync()
	{
		if (!_open) return;

		_open = false;

		await InvokeAsync(StateHasChanged);
	}

	internal async Task ShowAsync()
	{
		if (_open) return;

		_open = true;

		await InvokeAsync(StateHasChanged);
	}
}
