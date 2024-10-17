using Masa.Blazor;
using Microsoft.AspNetCore.Components;
using Microsoft.AspNetCore.Components.Authorization;
using Microsoft.AspNetCore.Components.Rendering;
using Microsoft.JSInterop;
using System.Diagnostics;
using System.Diagnostics.CodeAnalysis;
using System.Globalization;
using System.Net.Http.Headers;
using System.Security.Claims;
using System.Text.Json;

namespace Yi.Abp.WebApp.Client;

/// <summary>
/// 
/// </summary>
public sealed class AppAuthentication : ComponentBase, IDisposable
{
	private bool _initialized = false;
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
		AuthenticationStateProvider.GetLocalStorageItemAsync += GetLocalStorageItemAsync;
		AuthenticationStateProvider.SetLocalStorageItemAsync += SetLocalStorageItemAsync;
		AuthenticationStateProvider.RemoveLocalStorageItemAsync += RemoveLocalStorageItemAsync;
	}

	protected override void BuildRenderTree(RenderTreeBuilder builder)
	{
		if (_initialized)
		{
			builder.OpenComponent<CascadingValue<Task<AuthenticationState>>>(0);
			builder.AddComponentParameter(1, nameof(CascadingValue<Task<AuthenticationState>>.Value), _currentAuthenticationStateTask);
			builder.AddComponentParameter(2, nameof(CascadingValue<Task<AuthenticationState>>.ChildContent), ChildContent);
			builder.CloseComponent();
		}
	}

	protected override async Task OnAfterRenderAsync(bool firstRender)
	{
		if (firstRender)
		{
			try
			{
				await AuthenticationStateProvider.ReadJwtTokenAsync(false);
				_currentAuthenticationStateTask = AuthenticationStateProvider.GetAuthenticationStateAsync();
				var state = await JSRuntime.InvokeAsync<ClientStates>("__yiAbpAppLoader.dirLangIsDark");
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
			StateHasChanged();
		}
		else if (_initialized)
		{
			try
			{
				await JSRuntime.InvokeVoidAsync("__yiAbpAppLoader.loaded");
			}
			catch { }
		}
	}

	private void OnAuthenticationStateChanged(Task<AuthenticationState> newAuthStateTask)
	{
		_ = InvokeAsync(() =>
		{
			_currentAuthenticationStateTask = newAuthStateTask;
			StateHasChanged();
		});
	}

	private ValueTask<string?> GetLocalStorageItemAsync(string key)
		=> JSRuntime.InvokeAsync<string?>("localStorage.getItem", key);

	private ValueTask SetLocalStorageItemAsync(string key, string data)
		=> JSRuntime.InvokeVoidAsync("localStorage.setItem", key, data);

	private ValueTask RemoveLocalStorageItemAsync(string key)
		=> JSRuntime.InvokeVoidAsync("localStorage.removeItem", key);

	void IDisposable.Dispose()
	{
		AuthenticationStateProvider.AuthenticationStateChanged -= OnAuthenticationStateChanged;
		AuthenticationStateProvider.GetLocalStorageItemAsync -= GetLocalStorageItemAsync;
		AuthenticationStateProvider.SetLocalStorageItemAsync -= SetLocalStorageItemAsync;
		AuthenticationStateProvider.RemoveLocalStorageItemAsync -= RemoveLocalStorageItemAsync;
	}
}

/// <summary>
/// 
/// </summary>
/// <param name="AccessToken"></param>
/// <param name="RefreshToken"></param>
/// <param name="ExpiresAt"></param>
public record JwtTokenData(string? AccessToken,string? RefreshToken,DateTimeOffset? ExpiresAt)
{
	public bool IsExpiration(uint deadlineMinutes = 5)
	{
		if (ExpiresAt is null)
			return false;

		var diff = ExpiresAt - DateTimeOffset.UtcNow;
		return diff.Value.TotalMinutes <= deadlineMinutes;
	}

	public static List<Claim> GetClaimsFromJwt(string jwt)
	{
		var claims = new List<Claim>();
		var payload = jwt.Split('.')[1];
		var jsonBytes = ParseBase64WithoutPadding(payload);
		var keyValuePairs = JsonSerializer.Deserialize<Dictionary<string, object>>(jsonBytes);
		if (keyValuePairs != null)
		{
			keyValuePairs.TryGetValue(ClaimTypes.Role, out var roles);
			keyValuePairs.TryGetValue(GlobalConst.ApplicationClaimPermission, out var permissions);

			var roleValues = roles?.ToString()?.Trim();
			var permissionValues = permissions?.ToString()?.Trim();

			if (!string.IsNullOrWhiteSpace(roleValues))
			{
				if (roleValues.StartsWith('['))
				{
					var parsedRoles = JsonSerializer.Deserialize<string[]>(roleValues);
					if (parsedRoles?.Length > 0)
						claims.AddRange(parsedRoles.Select(role => new Claim(ClaimTypes.Role, role)));
				}
				else
					claims.Add(new Claim(ClaimTypes.Role, roleValues));

				keyValuePairs.Remove(ClaimTypes.Role);
			}

			if (!string.IsNullOrWhiteSpace(permissionValues))
			{
				if (permissionValues.StartsWith('['))
				{
					var parsedPermissions = JsonSerializer.Deserialize<string[]>(permissionValues);
					if (parsedPermissions?.Length > 0)
						claims.AddRange(parsedPermissions.Select(permission => new Claim(GlobalConst.ApplicationClaimPermission, permission)));
				}
				else
					claims.Add(new Claim(GlobalConst.ApplicationClaimPermission, permissionValues));

				keyValuePairs.Remove(GlobalConst.ApplicationClaimPermission);
			}

			claims.AddRange(keyValuePairs.Select(kvp => new Claim(kvp.Key, kvp.Value.ToString() ?? string.Empty)));
		}
		return claims;
	}

	public static byte[] ParseBase64WithoutPadding(string payload)
	{
		payload = payload.Trim().Replace('-', '+').Replace('_', '/');
		var base64 = payload.PadRight(payload.Length + (4 - payload.Length % 4) % 4, '=');
		return Convert.FromBase64String(base64);
	}

	public static DateTimeOffset? GetJwtExpiresAt(string? accessToken)
	{
		if (string.IsNullOrWhiteSpace(accessToken))
			return null;

		var identity = new ClaimsIdentity(GetClaimsFromJwt(accessToken), "jwt");
		var user = new ClaimsPrincipal(identity);
		var exp = user.FindFirst(c => c.Type.Equals("exp"))?.Value;
		if (!string.IsNullOrWhiteSpace(exp) && long.TryParse(exp, out var unixTimeSeconds))
			return DateTimeOffset.FromUnixTimeSeconds(unixTimeSeconds);

		return null;
	}
}

/// <summary>
/// 
/// </summary>
public sealed class JwtAuthenticationStateProvider(AppPublicSettings settings) : AuthenticationStateProvider
{
	private static readonly AuthenticationState s_anonymous = new(new(new ClaimsIdentity()));

	private JwtTokenData? _jwtToken;
	private AuthenticationState _authenticationState = s_anonymous; 
	private readonly AppPublicSettings _settings = settings;

	internal event Func<string, ValueTask<string?>>? GetLocalStorageItemAsync;
	internal event Func<string, string, ValueTask>? SetLocalStorageItemAsync;
	internal event Func<string, ValueTask>? RemoveLocalStorageItemAsync;

	public override Task<AuthenticationState> GetAuthenticationStateAsync() => Task.FromResult(_authenticationState);

	public JwtTokenData? JwtToken => _jwtToken;

	public AuthenticationState AuthenticationState => _authenticationState;

	public async Task ReadJwtTokenAsync(bool notify)
	{
		if (GetLocalStorageItemAsync is not null)
		{
			var value = await GetLocalStorageItemAsync(_settings.Name);
			if (!string.IsNullOrEmpty(value))
			{
				_jwtToken = JsonSerializer.Deserialize<JwtTokenData>(value);

				if (UpdateAuthenticationState() && notify)
					NotifyAuthenticationStateChanged(GetAuthenticationStateAsync());
			}
		}
	}

	public async Task UpdateJwtTokenAsync(JwtTokenData data, bool notify)
	{
		_jwtToken = data;

		if (SetLocalStorageItemAsync is not null)
		{
			var value = JsonSerializer.Serialize(data);
			await SetLocalStorageItemAsync(_settings.Name, value);
		}

		if (UpdateAuthenticationState() && notify)
			NotifyAuthenticationStateChanged(GetAuthenticationStateAsync());
	}

	public async Task RemoveJwtTokenAsync(bool notify)
	{
		_jwtToken = null;

		if (RemoveLocalStorageItemAsync is not null)
			await RemoveLocalStorageItemAsync(_settings.Name);

		if (UpdateAuthenticationState() && notify)
			NotifyAuthenticationStateChanged(GetAuthenticationStateAsync());
	}

	private bool UpdateAuthenticationState()
	{
		AuthenticationState authenticationState = s_anonymous;
		try
		{
			if (!string.IsNullOrEmpty(_jwtToken?.AccessToken))
			{
				var identity = new ClaimsIdentity(JwtTokenData.GetClaimsFromJwt(_jwtToken.AccessToken), "jwt");
				var user = new ClaimsPrincipal(identity);
				var exp = user.FindFirst(c => c.Type.Equals("exp"))?.Value;
				if (!string.IsNullOrWhiteSpace(exp) && long.TryParse(exp, out var unixTimeSeconds))
				{
					var expiresAt = DateTimeOffset.FromUnixTimeSeconds(unixTimeSeconds);
					Console.WriteLine($"Token expires at {expiresAt}");
					if (expiresAt > DateTimeOffset.UtcNow)
						authenticationState = new AuthenticationState(user);
				}
				else
					authenticationState = new AuthenticationState(user);
			}
		}
		catch
		{
			authenticationState = s_anonymous;
		}

		var oldUser = _authenticationState?.User;
		var newUser = authenticationState.User;
		var changed =
			oldUser?.Identity?.IsAuthenticated != newUser.Identity?.IsAuthenticated ||
			oldUser?.FindFirst(ClaimTypes.NameIdentifier)?.Value != newUser?.FindFirst(ClaimTypes.NameIdentifier)?.Value;

		_authenticationState = authenticationState;
		return changed;
	}
}

/// <summary>
/// 
/// </summary>
/// <param name="provider"></param>
public sealed class AuthenticationMessageHandler(JwtAuthenticationStateProvider? provider) : DelegatingHandler
{
	protected override async Task<HttpResponseMessage> SendAsync(HttpRequestMessage request, CancellationToken cancellationToken)
	{
		if (provider?.JwtToken is not null)
		{
			if (!string.IsNullOrEmpty(provider.JwtToken.AccessToken))
				request.Headers.Authorization = new AuthenticationHeaderValue("Bearer", provider.JwtToken.AccessToken);

			if (!string.IsNullOrEmpty(provider.JwtToken.RefreshToken) && provider.JwtToken.IsExpiration())
				request.Headers.TryAddWithoutValidation("X-Authorization", $"Bearer {provider.JwtToken.RefreshToken}");
		}

		Debug.Print(await GlobalConst.FormatHttpRequest(request));

		var response = await base.SendAsync(request, cancellationToken);

		if (provider is not null && response.Headers.TryGetValues("access-token", out var accessTokens))
		{
			try
			{
				if (accessTokens.Contains("invalid_token"))
					await provider.RemoveJwtTokenAsync(true);
				else
				{
					var accessToken = accessTokens.FirstOrDefault();
					string? refreshToken = null;
					var expiresAt = JwtTokenData.GetJwtExpiresAt(accessToken);
					if (response.Headers.TryGetValues("x-access-token", out var refreshTokens))
						refreshToken = refreshTokens.FirstOrDefault();

					await provider.UpdateJwtTokenAsync(new(accessToken, refreshToken, expiresAt), true);
				}
			}
			catch { }
		}

		return response;
	}
}

