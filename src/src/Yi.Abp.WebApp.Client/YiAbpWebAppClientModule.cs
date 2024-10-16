using Microsoft.AspNetCore.Components.WebAssembly.Hosting;
using System.Net.Http.Json;
using Volo.Abp.Autofac;
using Volo.Abp.Http.Client;
using Yi.Framework.Rbac.Application.Contracts;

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
						{
							clientBuilder.AddHttpMessageHandler<AuthenticationMessageHandler>();
						}
						break;
				}
			});

			options.ProxyClientHandlerActions.Add(static (remoteServiceConfigurationName, provider, handler) =>
			{
				// 如果服务器有 https 证书，但是证书不安全，则需要使用下面语句设置不校验证书，直接允许
				handler.ServerCertificateCustomValidationCallback = (message, cert, chain, error) => true;
			});
		});
	}

	public override async Task ConfigureServicesAsync(ServiceConfigurationContext context)
	{
		var environment = context.Services.GetSingletonInstance<IWebAssemblyHostEnvironment>();
		using var httpClient = new HttpClient();
		var requestUri = Path.Combine(environment.BaseAddress, nameof(AppPublicSettings));
		var uri = await httpClient.GetFromJsonAsync<AppPublicSettings>(requestUri);
		if (uri is not null)
		{
			context.Services.AddHttpClientProxies(
				typeof(YiFrameworkRbacApplicationContractsModule).Assembly,
				nameof(YiFrameworkRbacApplicationContractsModule)
			);
			Configure<AbpRemoteServiceOptions>(options =>
			{
				options.RemoteServices.Default = new(uri.ApiUrl, uri.Ver);
			});
		}
	}
}
