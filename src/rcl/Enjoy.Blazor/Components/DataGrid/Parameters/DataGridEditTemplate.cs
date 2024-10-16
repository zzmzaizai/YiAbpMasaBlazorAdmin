namespace Enjoy.Blazor.Components;

[ParametersSettable]
[CascadingTypeParameter(nameof(TItem))]
public partial class DataGridEditTemplate<TItem> : DataGridParametersBase<TItem> where TItem : class, new()
{
	[Parameter]
	public RenderFragment<IEditor<TItem>>? ChildContent { get; set; }

	protected override void OnInitialized()
	{
		if (DataGrid is not null)
		{
			DataGrid.EditTemplate = ChildContent;
		}
	}
}
