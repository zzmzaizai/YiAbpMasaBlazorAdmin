namespace Yi.Abp.WebApp.Client;

public record AppPrivateSettings(
	string HexSM4Key);

public record AppPublicSettings(
	string Name,
	string Lang,
	string Dir,
	string? ColorScheme,
	string SelfUrl,
	string ApiUrl,
	string? Ver,
	string HexSM4Key);

public record ClientStates(
	string Dir, 
	string Lang, 
	bool IsDark);
