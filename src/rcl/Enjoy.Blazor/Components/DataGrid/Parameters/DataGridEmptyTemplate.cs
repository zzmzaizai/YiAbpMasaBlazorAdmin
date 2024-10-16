namespace Enjoy.Blazor.Components;

[ParametersSettable]
[CascadingTypeParameter(nameof(TItem))]
public partial class DataGridEmptyTemplate<TItem> : DataGridParametersBase<TItem> where TItem : class, new()
{
	/// <summary>
	/// If specified, grids render this fragment when there is no content.
	/// </summary>
	[Parameter]
	public RenderFragment? ChildContent { get; set; }

	protected override void OnInitialized()
	{
		if (DataGrid is not null)
		{
			DataGrid.EmptyTemplate = ChildContent;
		}
	}
}
