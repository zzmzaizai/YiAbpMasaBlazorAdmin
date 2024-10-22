using Autofac;
using Microsoft.AspNetCore.Components.Authorization;
using Microsoft.AspNetCore.Components.WebAssembly.Hosting;
using System.Runtime.CompilerServices;
using Yi.Abp.WebApp.Client;

Console.WriteLine($"{DateTime.Now:yyyy/MM/dd HH:mm:ss.fff}:WebAssemblyHostBuilder start.");
var builder = WebAssemblyHostBuilder.CreateDefault(args);
builder.Services.AddMasaBlazor();

// Related this commit(https://github.com/dotnet/aspnetcore/commit/b99d805bc037fcac56afb79abeb7d5a43141c85e)
// Microsoft.AspNetCore.Blazor.BuildTools has been removed in net 5.0.
// This call may be removed when we find a suitable solution.
// System.Runtime.CompilerServices.AsyncStateMachineAttribute
Castle.DynamicProxy.Generators.AttributesToAvoidReplicating.Add<AsyncStateMachineAttribute>();

builder.Services.AddSingleton<IConfiguration>(builder.Configuration);
builder.Services.AddSingleton(builder);

var application = await builder.Services.AddApplicationAsync<YiAbpWebAppClientModule>(opts =>
{
	builder.Services.AddAutofacServiceProviderFactory();
	builder
		.Services
		.AddAuthorizationCore()
		.AddSingleton<JwtAuthenticationStateProvider>()
		.AddSingleton<AuthenticationStateProvider>(x => x.GetRequiredService<JwtAuthenticationStateProvider>())
		.AddTransient<AuthenticationMessageHandler>();

	var containerBuilder = builder.Services.GetSingletonInstance<IServiceProviderFactory<ContainerBuilder>>();
	builder.ConfigureContainer(containerBuilder);
	if (opts.Environment.IsNullOrWhiteSpace())
		opts.Environment = builder.HostEnvironment.Environment;
});

var host = builder.Build();
await application.InitializeAsync(host.Services);
Console.WriteLine($"{DateTime.Now:yyyy/MM/dd HH:mm:ss.fff}:WebAssemblyHostBuilder inited.");
await host.RunAsync();
