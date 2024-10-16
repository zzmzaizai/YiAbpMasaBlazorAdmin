using Microsoft.AspNetCore.Components.Authorization;
using Microsoft.AspNetCore.Components.Server.Circuits;
using Microsoft.AspNetCore.Mvc;
using Volo.Abp;
using Volo.Abp.AspNetCore.Serilog;
using Volo.Abp.Autofac;
using Volo.Abp.Http.Client;
using Volo.Abp.Modularity;
using Yi.Abp.WebApp.Client;
using Yi.Abp.WebApp.Components;
using Yi.Framework.Rbac.Application.Contracts;
using Yi.Framework.TenantManagement.Application.Contracts;

namespace Yi.Abp.WebApp;

[DependsOn(
    typeof(AbpAutofacModule),
    typeof(AbpHttpClientModule),
    typeof(YiFrameworkRbacApplicationContractsModule),
	typeof(YiFrameworkTenantManagementApplicationContractsModule),
	typeof(AbpAspNetCoreSerilogModule)
   )]
public class YiAbpWebAppModule : AbpModule
{
	public override void PreConfigureServices(ServiceConfigurationContext context)
	{
		PreConfigure<AbpHttpClientBuilderOptions>(options =>
		{
			options.ProxyClientBuildActions.Add((remoteServiceConfigurationName, clientBuilder) =>
			{
				switch (remoteServiceConfigurationName)
				{
					case nameof(YiFrameworkRbacApplicationContractsModule):
					case nameof(YiFrameworkTenantManagementApplicationContractsModule):
						{
							clientBuilder.AddHttpMessageHandler<CircuitAuthenticationMessageHandler>();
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

	public override void ConfigureServices(ServiceConfigurationContext context)
    {
		var settings = context.Services.GetSingletonInstance<AppPublicSettings>();

		//https://github.com/dotnet/aspnetcore/issues/52530
		context.Services.Configure<RouteOptions>(options =>
        {
            options.SuppressCheckForUnhandledSecurityMetadata = true;
        });

        // Add services to the container.
        context
            .Services
            .AddRazorComponents()
            .AddInteractiveServerComponents()
            .AddInteractiveWebAssemblyComponents();

        context
            .Services
            .AddAuthorization()
            .AddTransient<AnonymousHandler>()
            .AddScoped<JwtAuthenticationStateProvider>()
            .AddScoped<AuthenticationStateProvider>(x => x.GetRequiredService<JwtAuthenticationStateProvider>())
            .AddScoped<CircuitAuthenticationMessageHandler>()
		    .AddScoped<CircuitServicesAccessor>()
		    .AddScoped<CircuitHandler, CircuitServicesAccessorHandler>()
            .AddMasaBlazor();

        context
            .Services
            .AddAuthentication(options =>
            {
                options.DefaultScheme = AnonymousHandler.SchemeName;
                options.AddScheme<AnonymousHandler>(AnonymousHandler.SchemeName, AnonymousHandler.SchemeName);
            });

        context.Services.AddHttpClientProxies([
                (typeof(YiFrameworkRbacApplicationContractsModule).Assembly,nameof(YiFrameworkRbacApplicationContractsModule)),
                (typeof(YiFrameworkTenantManagementApplicationContractsModule).Assembly,nameof(YiFrameworkTenantManagementApplicationContractsModule))
            ]);

		Configure<AbpRemoteServiceOptions>(options =>
        {
            options.RemoteServices.Default = new(settings.ApiUrl, settings.Ver);
        });
    }

    public override void OnApplicationInitialization(ApplicationInitializationContext context)
    {
        var configuration = context.GetConfiguration();
        var environment = context.GetEnvironment();
        var app = (WebApplication)context.GetApplicationBuilder();
        app.UseAbpRequestLocalization();

        if (environment.IsDevelopment())
        {
            app.UseDeveloperExceptionPage();
        }
        else
        {
            app.UseExceptionHandler("/Error");
            app.UseHsts();
        }

        app.UseHttpsRedirection();
		app.UseAntiforgery();
		app.MapStaticAssets();

		app.MapRazorComponents<App>()
            .AddInteractiveServerRenderMode()
            .AddInteractiveWebAssemblyRenderMode()
            .AddAdditionalAssemblies(typeof(Client._Imports).Assembly);

		app.MapGet($"/{nameof(AppPublicSettings)}", static async (HttpContext context, [FromServices] AppPublicSettings settings) =>
		{
			context.Response.ContentType = "application/json";
			await context.Response.WriteAsJsonAsync(settings);
		});
	}
}
