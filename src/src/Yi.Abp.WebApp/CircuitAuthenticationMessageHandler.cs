using System.Diagnostics;
using System.Net.Http.Headers;

namespace Yi.Abp.WebApp.Client;

public sealed class CircuitAuthenticationMessageHandler(CircuitServicesAccessor circuitServicesAccessor) : DelegatingHandler
{
	protected override async Task<HttpResponseMessage> SendAsync(HttpRequestMessage request, CancellationToken cancellationToken)
	{
		var provider = circuitServicesAccessor.Services?.GetService<JwtAuthenticationStateProvider>();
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
					await provider.RemoveJwtTokenAndNotifyAsync(true);
				else
				{
					var accessToken = accessTokens.FirstOrDefault();
					string? refreshToken = null;
					var expiresAt = GlobalConst.GetJwtExpiresAt(accessToken);
					if (response.Headers.TryGetValues("x-access-token", out var refreshTokens))
						refreshToken = refreshTokens.FirstOrDefault();

					await provider.UpdateJwtTokenAndNotifyAsync(new(
						accessToken,
						refreshToken,
						expiresAt,
						provider.JwtToken?.LoginName,
						provider.JwtToken?.Password), true);
				}
			}
			catch { }
		}

		return response;
	}
}
