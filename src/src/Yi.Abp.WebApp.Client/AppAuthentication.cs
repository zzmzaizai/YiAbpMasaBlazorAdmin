using Masa.Blazor;
using Microsoft.AspNetCore.Components;
using Microsoft.AspNetCore.Components.Authorization;
using Microsoft.AspNetCore.Components.Rendering;
using Microsoft.JSInterop;
using System.Diagnostics.CodeAnalysis;

namespace Yi.Abp.WebApp.Client;

/// <summary>
/// 
/// </summary>
public sealed class AppAuthentication : ComponentBase, IDisposable
{
	private bool _initialized = false;
	private bool _loaded = false;
	private Task<AuthenticationState>? _currentAuthenticationStateTask;

	/// <summary>
	/// The content to which the authentication state should be provided.
	/// </summary>
	[Parameter]
	public RenderFragment? ChildContent { get; set; }

	[Inject]
	[NotNull]
	private IJSRuntime? JSRuntime { get; set; }

	[Inject]
	[NotNull]
	private I18n? I18n { get; set; }

	[Inject]
	[NotNull]
	private MasaBlazor? Masa { get; set; }

	[Inject]
	[NotNull]
	private JwtAuthenticationStateProvider? AuthenticationStateProvider { get; set; }

	protected override void OnInitialized()
	{
		AuthenticationStateProvider.AuthenticationStateChanged += OnAuthenticationStateChanged;
		AuthenticationStateProvider.GetAuthentication += GetAppAuthentication;

		if (OperatingSystem.IsBrowser())
		{
			try
			{
				AuthenticationStateProvider.ReadJwtTokenInProcess();
				_currentAuthenticationStateTask = AuthenticationStateProvider.GetAuthenticationStateAsync();
				var state = ((IJSInProcessRuntime)JSRuntime).Invoke<ClientStates>("YiAbpWebApp.dirLangIsDark");
				if (state is not null)
				{
					Masa.RTL = state.Dir == "rtl";
					Masa.SetTheme(state.IsDark);
					//I18n.SetCulture(CultureInfo.GetCultureInfo(state.Lang));
				}
			}
			catch { }
			finally
			{
				_initialized = true;
			}

			Console.WriteLine($"{DateTime.Now:yyyy/MM/dd HH:mm:ss}:init jwtToken completed.");
		}
	}

	protected override void BuildRenderTree(RenderTreeBuilder builder)
	{
		if (_initialized || OperatingSystem.IsBrowser())
		{
			builder.OpenComponent<CascadingValue<Task<AuthenticationState>>>(0);
			builder.AddComponentParameter(1, nameof(CascadingValue<Task<AuthenticationState>>.Value), _currentAuthenticationStateTask);
			builder.AddComponentParameter(2, nameof(CascadingValue<Task<AuthenticationState>>.ChildContent), ChildContent);
			builder.CloseComponent();
		}
	}

	protected override async Task OnAfterRenderAsync(bool firstRender)
	{
		await CloseLoaderAsync();

		if (firstRender && !OperatingSystem.IsBrowser())
		{
			try
			{
				await AuthenticationStateProvider.ReadJwtTokenAndNotifyAsync(false);
				_currentAuthenticationStateTask = AuthenticationStateProvider.GetAuthenticationStateAsync();
				var state = await JSRuntime.InvokeAsync<ClientStates>("YiAbpWebApp.dirLangIsDark");
				if (state is not null)
				{
					Masa.RTL = state.Dir == "rtl";
					Masa.SetTheme(state.IsDark);
					//I18n.SetCulture(CultureInfo.GetCultureInfo(state.Lang));
				}
			}
			catch { }
			finally
			{
				_initialized = true;
				StateHasChanged();
			}
		}
	}

	public void OnAuthenticationStateChanged(Task<AuthenticationState> newAuthStateTask)
	{
		_ = InvokeAsync(() =>
		{
			_currentAuthenticationStateTask = newAuthStateTask;
			StateHasChanged();
		});
	}

	private async Task CloseLoaderAsync()
	{
		if (_initialized && !_loaded)
		{
			try
			{
				await JSRuntime.InvokeVoidAsync("YiAbpWebApp.loaded");
			}
			catch { }
			finally
			{
				_loaded = true;
			}
		}
	}

	private AppAuthentication GetAppAuthentication() => this;

	public ValueTask<string?> GetLocalStorageItemAsync(string key)
		=> JSRuntime.InvokeAsync<string?>("localStorage.getItem", key);

	public ValueTask SetLocalStorageItemAsync(string key, string data)
		=> JSRuntime.InvokeVoidAsync("localStorage.setItem", key, data);

	public ValueTask RemoveLocalStorageItemAsync(string key)
		=> JSRuntime.InvokeVoidAsync("localStorage.removeItem", key);

	public string? GetLocalStorageItem(string key)
		=> ((IJSInProcessRuntime)JSRuntime).Invoke<string?>("localStorage.getItem", key);

	void IDisposable.Dispose()
	{
		AuthenticationStateProvider.AuthenticationStateChanged -= OnAuthenticationStateChanged;
		AuthenticationStateProvider.GetAuthentication -= GetAppAuthentication;
	}
}

