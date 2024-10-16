namespace Enjoy.Blazor.Components;

public sealed class EText : Container
{
	private string _tagName = "span";

	[CascadingParameter(Name = "IsDark")] 
	public bool CascadingIsDark { get; set; }

	[Parameter]
	[SuppressMessage("Usage", "BL0007:Component parameters should be auto properties", Justification = "<挂起>")]
	public string HtmlTag
	{
		get => _tagName;
		set => _tagName = string.IsNullOrWhiteSpace(value) ? "span" : value;
	}

	protected override string TagName => _tagName;

	protected override IEnumerable<string> BuildComponentClass()
	{
		return [CssClassUtils.GetTheme(CascadingIsDark, false)];
	}
}
