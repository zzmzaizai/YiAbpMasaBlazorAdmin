using Volo.Abp.Application;
using Volo.Abp.FluentValidation;
using Volo.Abp.Modularity;

namespace Yi.Framework.Ddd.Application.Contracts
{
    [DependsOn(typeof(AbpDddApplicationContractsModule), typeof(AbpFluentValidationModule))]
    public class YiFrameworkDddApplicationContractsModule : AbpModule
    {
    }
}
