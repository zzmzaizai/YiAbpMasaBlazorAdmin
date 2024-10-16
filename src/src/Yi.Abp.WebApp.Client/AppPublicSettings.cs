namespace Yi.Abp.WebApp.Client;

public record AppPublicSettings(string Name,string Lang,string Dir,string? ColorScheme,string SelfUrl, string ApiUrl, string? Ver);

public record ClientStates(string Dir, string Lang, bool IsDark);
