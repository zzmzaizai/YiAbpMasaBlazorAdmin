using Microsoft.AspNetCore.Components.WebAssembly.Hosting;
using System.Net.Http.Json;
using Volo.Abp.Autofac;
using Volo.Abp.Http.Client;
using Yi.Framework.Rbac.Application.Contracts;
using Yi.Framework.TenantManagement.Application.Contracts;

namespace Yi.Abp.WebApp.Client;

[DependsOn(
	typeof(AbpAutofacModule),
	typeof(AbpHttpClientModule),
	typeof(YiFrameworkRbacApplicationContractsModule))]
public class YiAbpWebAppClientModule : AbpModule
{
	public override void PreConfigureServices(ServiceConfigurationContext context)
	{
		PreConfigure<AbpHttpClientBuilderOptions>(options =>
		{
			options.ProxyClientBuildActions.Add(static (remoteServiceConfigurationName, clientBuilder) =>
			{
				switch (remoteServiceConfigurationName)
				{
					case nameof(YiFrameworkRbacApplicationContractsModule):
					case nameof(YiFrameworkTenantManagementApplicationContractsModule):
						{
							clientBuilder.AddHttpMessageHandler<AuthenticationMessageHandler>();
						}
						break;
				}
			});
		});
	}

	public override async Task ConfigureServicesAsync(ServiceConfigurationContext context)
	{
		var environment = context.Services.GetSingletonInstance<IWebAssemblyHostEnvironment>();
		using var httpClient = new HttpClient();
		var requestUri = Path.Combine(environment.BaseAddress, nameof(AppPublicSettings));
		var settings = await httpClient.GetFromJsonAsync<AppPublicSettings>(requestUri)
			?? throw new Exception("WebApp Configuration not found");

		context.Services.AddSingleton(settings);
		context.Services.AddHttpClientProxies([
			(typeof(YiFrameworkRbacApplicationContractsModule).Assembly,nameof(YiFrameworkRbacApplicationContractsModule)),
			(typeof(YiFrameworkTenantManagementApplicationContractsModule).Assembly,nameof(YiFrameworkTenantManagementApplicationContractsModule))
		]);
		Configure<AbpRemoteServiceOptions>(options =>
		{
			options.RemoteServices.Default = new(settings.ApiUrl, settings.Ver);
		});
	}
}
