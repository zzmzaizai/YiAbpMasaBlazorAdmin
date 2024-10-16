using FluentValidation;

namespace Yi.Framework.Rbac.Application.Contracts.Dtos.Account
{
    public class LoginInputVo
    {
        public string UserName { get; set; } = string.Empty;
        public string Password { get; set; } = string.Empty;

        public string? Uuid { get; set; }

        public string? Code { get; set; }
    }

	public class LoginInputVa : AbstractValidator<LoginInputVo>
	{
		public LoginInputVa()
		{
			RuleFor(x => x.UserName).NotEmpty();
			RuleFor(x => x.Password).NotEmpty();
			RuleFor(x => x.Code).NotEmpty();
			RuleFor(x => x.Uuid).NotEmpty();
		}
	}
}
