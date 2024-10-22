using Microsoft.AspNetCore.Components.Authorization;
using System.Security.Claims;
using System.Text.Json;

namespace Yi.Abp.WebApp.Client;

/// <summary>
/// 
/// </summary>
public sealed class JwtAuthenticationStateProvider(AppPublicSettings settings) : AuthenticationStateProvider
{
	private static readonly AuthenticationState s_anonymous = new(new(new ClaimsIdentity()));

	private JwtTokenData? _jwtToken;
	private AuthenticationState _authenticationState = s_anonymous; 
	private readonly AppPublicSettings _settings = settings;

	internal event Func<AppAuthentication>? GetAuthentication;

	public override Task<AuthenticationState> GetAuthenticationStateAsync() => Task.FromResult(_authenticationState);

	public JwtTokenData? JwtToken => _jwtToken;

	public AuthenticationState AuthenticationState => _authenticationState;

	public AppPublicSettings Settings => _settings;

	public bool ReadJwtTokenInProcess()
	{
		if (GetAuthentication is not null)
		{
			var value = GetAuthentication().GetLocalStorageItem(_settings.Name);
			if (!string.IsNullOrEmpty(value))
			{
				_jwtToken = JsonSerializer.Deserialize<JwtTokenData>(value);
				return UpdateAuthenticationState();
			}
		}

		return false;
	}

	public async Task ReadJwtTokenAndNotifyAsync(bool notify)
	{
		if (GetAuthentication is not null)
		{
			var value = await GetAuthentication().GetLocalStorageItemAsync(_settings.Name);
			if (!string.IsNullOrEmpty(value))
			{
				_jwtToken = JsonSerializer.Deserialize<JwtTokenData>(value);

				if (UpdateAuthenticationState() && notify)
					NotifyAuthenticationStateChanged(GetAuthenticationStateAsync());
			}
		}
	}

	public async Task UpdateJwtTokenAndNotifyAsync(JwtTokenData data, bool notify)
	{
		_jwtToken = data;

		if (GetAuthentication is not null)
		{
			var value = JsonSerializer.Serialize(data);
			await GetAuthentication().SetLocalStorageItemAsync(_settings.Name, value);
		}

		if (UpdateAuthenticationState() && notify)
			NotifyAuthenticationStateChanged(GetAuthenticationStateAsync());
	}

	public async Task RemoveJwtTokenAndNotifyAsync(bool notify)
	{
		_jwtToken = null;

		if (GetAuthentication is not null)
			await GetAuthentication().RemoveLocalStorageItemAsync(_settings.Name);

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
				var identity = new ClaimsIdentity(GlobalConst.GetClaimsFromJwt(_jwtToken.AccessToken), "jwt");
				var user = new ClaimsPrincipal(identity);
				var exp = user.FindFirst(c => c.Type.Equals("exp"))?.Value;
				if (!string.IsNullOrWhiteSpace(exp) && long.TryParse(exp, out var unixTimeSeconds))
				{
					var expiresAt = DateTimeOffset.FromUnixTimeSeconds(unixTimeSeconds);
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

