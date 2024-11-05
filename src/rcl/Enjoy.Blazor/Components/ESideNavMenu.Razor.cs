using Microsoft.AspNetCore.Components.Routing;
using System.ComponentModel;
using System.Runtime.CompilerServices;
using MenuItem = Enjoy.Blazor.Abstractions.DataNode<(string Code, string? Icon, string? Href)>;

namespace Enjoy.Blazor.Components;

public enum SideNavMenuMode
{
	List,
	Mixed,
	Popup
}

public partial class ESideNavMenu: IDisposable
{
	private MenuItem? _currentGroup;

	[Parameter(CaptureUnmatchedValues = true)]
	public IReadOnlyDictionary<string, object>? AdditionalAttributes { get; set; }

	[CascadingParameter(Name = "IsDark")]
	private bool CascadingIsDark { get; set; }

	/// <summary>
	/// Optional CSS class names. If given, these will be included in the class attribute of the component.
	/// </summary>
	[Parameter]
	[Description("Optional CSS class names. If given, these will be included in the class attribute of the component.")]
	public string? Class { get; set; }

	/// <summary>
	/// Optional in-line styles. If given, these will be included in the style attribute of the component.
	/// </summary>
	[Parameter]
	[Description("Optional in-line styles. If given, these will be included in the style attribute of the component.")]
	public string? Style { get; set; }

	/// <summary>
	/// Indicate whether it is in dark mode.
	/// </summary>
	[Parameter]
	[Description("Indicate whether it is in dark mode.")]
	public bool Dark { get; set; }

	/// <summary>
	/// Indicate whether it is in bright mode.
	/// </summary>
	[Parameter]
	[Description("Indicate whether it is in bright mode.")]
	public bool Light { get; set; }

	/// <summary>
	/// Indicate whether the display is compact or not.
	/// </summary>
	[Parameter]
	[Description("Indicate whether the display is compact or not.")]
	public bool Dense { get; set; }

	[Parameter]
	public SideNavMenuMode Mode { get; set; } = SideNavMenuMode.List;

	[Parameter]
	public List<MenuItem>? MenuItems { get; set; }

	[Parameter]
	public List<(string Icon, string? Text, EventCallback Callback)>? FixedActions { get; set; }

	[Parameter]
	public RenderFragment? TopBarImage { get; set; }

	[Parameter]
	public RenderFragment<(string Code, string? Icon, string? Href)?>? TopMenuContent { get; set; }

	//
	// 摘要:
	//     Gets or sets a value representing the URL matching behavior.
	[Parameter]
	public NavLinkMatch Match { get; set; }

	[Parameter]
	public int MenuWidth { get; set; } = 256;

	public bool IsDark
	{
		get
		{
			if (Dark)
			{
				return true;
			}

			if (Light)
			{
				return false;
			}

			return CascadingIsDark;
		}
	}

	internal string? ClassValue => new StringBuilder(Class)
		.AddClass("e-side-nav-menu")
		.AddClass("theme--dark", "theme--light", IsDark)
		.AddClass("dense", Dense)
		.ToString();

	[Inject]
	[NotNull]
	private MasaBlazor? MasaBlazor { get; set; }

	[Inject]
	[NotNull]
	private NavigationManager? NavigationManager { get; set; }

	protected override void OnInitialized()
	{
		NavigationManager.LocationChanged += OnLocationChanged;
		UpdateHerfMatch(MenuItems, NavigationManager.Uri);

		_currentGroup = MenuItems?.FirstOrDefault(x => x.Selected == true);
	}

	protected override void OnParametersSet()
	{
		UpdateApplication();
	}

	public void Dispose()
	{
		// MasaBlazor.WindowSizeChanged -= MasaBlazorWindowSizeChanged;
		// MasaBlazor.Application.PropertyChanged -= ApplicationPropertyChanged;
		NavigationManager.LocationChanged -= OnLocationChanged;
		GC.SuppressFinalize(this);
	}

	private void UpdateApplication()
	{
		var value = Mode switch
		{
			SideNavMenuMode.List => MenuWidth,
			SideNavMenuMode.Mixed => MenuWidth + 56,
			SideNavMenuMode.Popup => 56,
			_ => 0,
		};

		if (MasaBlazor.RTL)
			SetApplicationRight(MasaBlazor.Application, value);
		else
			SetApplicationLeft(MasaBlazor.Application, value);
	}

	private bool UpdateHerfMatch(ICollection<MenuItem>? items, string currentUriAbsolute)
	{
		var matchedCount = 0;
		if (items?.Count > 0)
		{
			foreach (var item in items)
			{
				var matched = item.Children?.Count > 0
					? UpdateHerfMatch(item.Children, currentUriAbsolute)
					: ShouldMatch(item.Value.Href, currentUriAbsolute);

				if (matched)
					matchedCount++;

				item.Selected = matched;
			}
		}
		return matchedCount > 0;
	}

	private static void ClearState(MenuItem item)
	{
		if (item.Children?.Count > 0)
			foreach (var subItem in item.Children)
				ClearState(subItem);
		else
		{
			item.Expanded = null;
			item.Selected = null;
		}
	}

	private void HandleOnExpanded(MenuItem item)
	{
		if (item == _currentGroup)
			item.Expanded = item.Expanded != true;
		else
		{
			if (_currentGroup is not null)
				_currentGroup.Expanded = false;

			_currentGroup = item;
			item.Expanded = true;
		}
	}

	private void HandleOnClick(MenuItem item)
	{
		HandleOnExpanded(item);
	}

	private void OnLocationChanged(object? sender, LocationChangedEventArgs args)
	{
		UpdateHerfMatch(MenuItems, args.Location);
		StateHasChanged();
	}

	private bool ShouldMatch(string? hrefAbsolute, string currentUriAbsolute)
	{
		if (hrefAbsolute is null)
			return false;

		if (EqualsHrefExactlyOrIfTrailingSlashAdded(hrefAbsolute, currentUriAbsolute))
			return true;

		if (Match == NavLinkMatch.Prefix && IsStrictlyPrefixWithSeparator(currentUriAbsolute, hrefAbsolute))
			return true;

		return false;
	}

	private static bool EqualsHrefExactlyOrIfTrailingSlashAdded(string? hrefAbsolute, string currentUriAbsolute)
	{
		if (string.Equals(currentUriAbsolute, hrefAbsolute, StringComparison.OrdinalIgnoreCase))
			return true;

		if (hrefAbsolute?.Length > 0 && currentUriAbsolute.Length == hrefAbsolute.Length - 1 && hrefAbsolute[hrefAbsolute.Length - 1] == '/' && hrefAbsolute.StartsWith(currentUriAbsolute, StringComparison.OrdinalIgnoreCase))
			return true;

		return false;
	}

	private static string CombineWithSpace(string str1, string str2)
	{
		if (str1 is not null)
			return str1 + " " + str2;

		return str2;
	}

	private static bool IsStrictlyPrefixWithSeparator(string value, string prefix)
	{
		int length = prefix.Length;
		if (value.Length > length)
		{
			if (value.StartsWith(prefix, StringComparison.OrdinalIgnoreCase))
			{
				if (length != 0 && IsUnreservedCharacter(prefix[length - 1]))
					return !IsUnreservedCharacter(value[length]);

				return true;
			}

			return false;
		}

		return false;
	}

	private static bool IsUnreservedCharacter(char c)
	{
		if (!char.IsLetterOrDigit(c) && c != '-' && c != '.' && c != '_')
			return c == '~';

		return true;
	}

	[UnsafeAccessor(UnsafeAccessorKind.Method, Name = "set_Left")]
	extern static void SetApplicationLeft(Application application, double value);

	[UnsafeAccessor(UnsafeAccessorKind.Method, Name = "set_Right")]
	extern static void SetApplicationRight(Application application, double value);
}
