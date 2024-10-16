using System.ComponentModel;

namespace Enjoy.Blazor.Components;

[ParametersSettable]
[CascadingTypeParameter(nameof(TItem))]
public partial class DataGridRendeCallback<TItem> : DataGridParametersBase<TItem> where TItem : class, new()
{
	/// <summary>
	///  Get or set the callback before line rendering, used to set the properties of line components.
	/// </summary>
	[Parameter]
	[Description("Get or set the callback before line rendering, used to set the properties of line components.")]
	public Action<DataGridRowRenderEventArgs<TItem>>? OnBeforeRowRender { get; set; }

	/// <summary>
	/// Get or set the callback when the first rendering is completed.
	/// </summary>
	[Parameter]
	[Description("Get or set the callback when the first rendering is completed.")]
	public Action? OnFirstRenderComplete { get; set; }

	protected override void OnInitialized()
	{
		if (DataGrid is not null)
		{
			DataGrid.OnBeforeRowRender = OnBeforeRowRender;
			DataGrid.OnFirstRenderComplete = OnFirstRenderComplete;
		}
	}
}
