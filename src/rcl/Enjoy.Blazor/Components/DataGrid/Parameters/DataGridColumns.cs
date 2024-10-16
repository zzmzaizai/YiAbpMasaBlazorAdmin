namespace Enjoy.Blazor.Components;

[ParametersSettable]
[CascadingTypeParameter(nameof(TItem))]
public partial class DataGridColumns<TItem> : DataGridParametersBase<TItem> where TItem : class, new()
{
	[Parameter]
	public RenderFragment<TItem>? ChildContent { get; set; }

	protected override void BuildRenderTree(RenderTreeBuilder builder)
	{
		if (DataGrid is not null && ChildContent is not null)
		{
			builder.SetContent(ChildContent(new()));
		}
	}
}
