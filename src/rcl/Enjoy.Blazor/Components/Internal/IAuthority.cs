namespace Enjoy.Blazor.Components.Internal;

/// <summary>
/// Interface for customizing check permissions.
/// </summary>
public interface IAuthority
{
	/// <summary>
	/// Method for customizing check permissions.
	/// </summary>
	/// <param name="code">Custom permission code</param>
	/// <returns></returns>
	bool CheckPermission(string code);
}
