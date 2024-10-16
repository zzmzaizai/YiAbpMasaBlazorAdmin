namespace Enjoy.Blazor.Components;

/// <summary>
/// 参数传递组件
/// </summary>
/// <typeparam name="TValue"></typeparam>
[CascadingTypeParameter(nameof(TValue))]
public class EFilterCondition<TValue> : ComponentBase
{
	/// <summary>
	/// 获取/设置 筛选项
	/// </summary>
	[Parameter]
	public IFilterCondition<TValue?>? Condition { get; set; }

	[Parameter]
	public RenderFragment<IFilterCondition<TValue?>>? ChildContent { get; set; }

	protected override void BuildRenderTree(RenderTreeBuilder builder)
	{
		if (Condition is null)
		{
			builder
				.OpenRazorComponent<MAlert>()
				.SetComponentParameter(nameof(MAlert.Dense), true)
				.SetComponentParameter(nameof(MAlert.Text), true)
				.SetComponentParameter(nameof(MAlert.Type), AlertTypes.Warning)
				.SetComponentParameter(nameof(MAlert.Value), true)
				.SetComponentParameter(nameof(MAlert.ChildContent), new MarkupString("Incorrect member expression used."))
				.CloseComponent();
		}
		else
		{
			builder.SetContent(ChildContent, Condition);
		}
	}
}
