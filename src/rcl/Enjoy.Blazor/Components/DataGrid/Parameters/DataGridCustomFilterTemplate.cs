namespace Enjoy.Blazor.Components;

[ParametersSettable]
[CascadingTypeParameter(nameof(TItem))]
public partial class DataGridCustomFilterTemplate<TItem> : DataGridParametersBase<TItem> where TItem : class, new()
{
	[Parameter]
	public RenderFragment<ICustomFilter<TItem>>? ChildContent { get; set; }

	protected override void OnInitialized()
	{
		if (DataGrid is not null)
		{
			DataGrid.FilterTemplate = ChildContent;
		}
	}
}
