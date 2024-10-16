using Microsoft.AspNetCore.Authentication;
using Microsoft.Extensions.Options;
using System.Security.Claims;
using System.Security.Principal;
using System.Text.Encodings.Web;

namespace Yi.Abp.WebApp;

public sealed class AnonymousHandler(IOptionsMonitor<AuthenticationSchemeOptions> options,
	ILoggerFactory logger,
	UrlEncoder encoder) : AuthenticationHandler<AuthenticationSchemeOptions>(options, logger, encoder)
{
	public const string SchemeName = "Anonymous";

	private static readonly ClaimsPrincipal _anonymous = new(new GenericIdentity(SchemeName));

	protected override Task<AuthenticateResult> HandleAuthenticateAsync()
	{
		var ticket = new AuthenticationTicket(_anonymous, Scheme.Name);
		return Task.FromResult(AuthenticateResult.Success(ticket));
	}
}