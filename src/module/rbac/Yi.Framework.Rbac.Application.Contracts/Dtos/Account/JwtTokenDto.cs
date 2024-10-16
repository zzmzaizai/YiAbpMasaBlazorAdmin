namespace Yi.Framework.Rbac.Application.Contracts.Dtos.Account
{
    public class JwtTokenDto
    {
        public required string Token { get; set; }
        public required string RefreshToken { get; set; }
    }
}
