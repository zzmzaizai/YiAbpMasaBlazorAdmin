using EasilyNET.Security;
using System.Security.Claims;
using System.Text;
using System.Text.Json;

namespace Yi.Abp.WebApp.Client;

public static class GlobalConst
{
	public const string ApplicationClaimPermission = "Permission";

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
						claims.AddRange(parsedPermissions.Select(permission => new Claim(ApplicationClaimPermission, permission)));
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

	public static bool SM4DecryptECB(string? hexSM4Key, string? base64Data, out string? utf8Data)
	{
		if(string.IsNullOrEmpty(hexSM4Key)||string.IsNullOrEmpty(base64Data))
		{
			utf8Data = null;
			return false;
		}

		try
		{
			var bytes = Convert.FromBase64String(base64Data);
			var decryptBytes = Sm4Crypt.DecryptECB(hexSM4Key, true, bytes);
			utf8Data = Encoding.UTF8.GetString(decryptBytes);
			return true;
		}
		catch
		{
			utf8Data = null;
			return false;
		}
	}

	public static bool SM4EncryptECB(string? hexSM4Key, string? utf8Data, out string? base64Data)
	{
		if (string.IsNullOrEmpty(hexSM4Key) || string.IsNullOrEmpty(utf8Data))
		{
			base64Data = null;
			return false;
		}

		try
		{
			var bytes = Encoding.UTF8.GetBytes(utf8Data);
			var encryptBytes = Sm4Crypt.EncryptECB(hexSM4Key, true, bytes);
			base64Data = Convert.ToBase64String(encryptBytes);
			return true;
		}
		catch
		{
			base64Data = null;
			return false;
		}
	}
}