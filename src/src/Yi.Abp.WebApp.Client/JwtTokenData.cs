namespace Yi.Abp.WebApp.Client;

/// <summary>
/// 
/// </summary>
/// <param name="AccessToken"></param>
/// <param name="RefreshToken"></param>
/// <param name="ExpiresAt"></param>
public record JwtTokenData(string? AccessToken, string? RefreshToken, DateTimeOffset? ExpiresAt, string? LoginName, string? Password)
{
	public bool IsExpiration(uint deadlineMinutes = 5)
	{
		if (ExpiresAt is null)
			return false;

		var diff = ExpiresAt - DateTimeOffset.UtcNow;
		return diff.Value.TotalMinutes <= deadlineMinutes;
	}
}

