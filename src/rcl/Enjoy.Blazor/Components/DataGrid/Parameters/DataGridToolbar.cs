namespace Enjoy.Blazor.Components;

[ParametersSettable]
[CascadingTypeParameter(nameof(TItem))]
public partial class DataGridToolbar<TItem> : DataGridParametersBase<TItem> where TItem : class, new()
{
	[Parameter]
	public RenderFragment? ChildContent { get; set; }

	protected override void OnInitialized()
	{
		if (DataGrid is not null)
		{
			DataGrid.Actions = ChildContent;
		}
	}
}
