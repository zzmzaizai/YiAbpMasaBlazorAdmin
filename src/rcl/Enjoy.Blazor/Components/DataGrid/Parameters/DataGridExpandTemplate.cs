namespace Enjoy.Blazor.Components;

[ParametersSettable]
[CascadingTypeParameter(nameof(TItem))]
public partial class DataGridExpandTemplate<TItem> : DataGridParametersBase<TItem> where TItem : class, new()
{
	[Parameter]
	public RenderFragment<TItem>? ChildContent { get; set; }

	protected override void OnInitialized()
	{
		if (DataGrid is not null)
		{
			DataGrid.ExpandTemplate = ChildContent;
		}
	}
}
