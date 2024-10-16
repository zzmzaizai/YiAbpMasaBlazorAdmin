using Microsoft.AspNetCore.Components.Authorization;
using System.Text;

namespace Yi.Abp.WebApp.Client;

public static class GlobalConst
{
	public const string AppName = "YiAbpWebApp";
	public const string PreloadName = AppName + "Preload";
	public const string PreloadTemplateName = AppName + "PreloadTemplate";
	public const string ApplicationClaimPermission = "Permission";

	public static bool IsAuthenticated(this AuthenticationState? state)
	{
		return !string.IsNullOrEmpty(state?.User?.Identity?.Name) && state.User.Identity.IsAuthenticated;
	}

	public static async Task<string> FormatHttpRequest(HttpRequestMessage request)
	{
		var builder = new StringBuilder();

		builder.AppendLine($"Request Method: {request.Method}");
		builder.AppendLine($"Request URI: {request.RequestUri}");

		foreach (var header in request.Headers)
		{
			builder.AppendLine($"Header: {header.Key} = {string.Join(", ", header.Value)}");
		}

		if (request.Content is not null)
		{
			var contentString = await request.Content.ReadAsStringAsync();
			builder.AppendLine($"Request Body: {contentString}");
		}

		return builder.ToString();
	}
}