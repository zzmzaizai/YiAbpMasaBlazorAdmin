namespace Enjoy.Blazor.Components;

public abstract class DataGridParametersBase<TItem> : ComponentBase where TItem : class, new()
{
	[Inject]
	[NotNull]
	private IPopupService? Popup { get; set; }

	[CascadingParameter]
	protected EDataGrid<TItem>? DataGrid { get; set; }

	protected override async Task OnAfterRenderAsync(bool firstRender)
	{
		if (firstRender && DataGrid is null)
		{
			await Popup.EnqueueSnackbarAsync($"{this.GetType()} must be placed in ChildContent of EDataGrid component.", AlertTypes.Error);
		}
	}
}