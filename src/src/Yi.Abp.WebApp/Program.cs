using Serilog;
using Serilog.Events;
using Yi.Abp.WebApp;
using Yi.Abp.WebApp.Client;

//创建日志,可使用{SourceContext}记录
Log.Logger = new LoggerConfiguration()
	.MinimumLevel.Debug()
	.MinimumLevel.Override("Microsoft", LogEventLevel.Information)
	.MinimumLevel.Override("Microsoft.AspNetCore.Hosting.Diagnostics", LogEventLevel.Error)
	.Enrich.FromLogContext()
	.WriteTo.Async(c => c.File("logs/all/log-.txt", rollingInterval: RollingInterval.Day, restrictedToMinimumLevel: LogEventLevel.Debug))
	.WriteTo.Async(c => c.File("logs/error/errorlog-.txt", rollingInterval: RollingInterval.Day, restrictedToMinimumLevel: LogEventLevel.Error))
	.WriteTo.Async(c => c.Console())
	.CreateLogger();

try
{
	Log.Information("Starting web host.");
	var builder = WebApplication.CreateBuilder(args);
	var privateSettings = builder.Configuration.GetSection("Private").Get<AppPrivateSettings>()
		?? throw new Exception("Private Configuration not found");
	var publicSettings = builder.Configuration.GetSection("Public").Get<AppPublicSettings>()
		?? throw new Exception("Public Configuration not found");

	System.Text.Encoding.RegisterProvider(System.Text.CodePagesEncodingProvider.Instance);

	builder.Host.UseAutofac().UseSerilog();
	builder.Services.AddSingleton(privateSettings);
	builder.Services.AddSingleton(publicSettings);
	builder.WebHost.UseUrls(publicSettings.SelfUrl);

	await builder.AddApplicationAsync<YiAbpWebAppModule>();

	var app = builder.Build();
	await app.InitializeApplicationAsync();
	await Task.Delay(5000);
	await app.RunAsync();
}
catch (Exception ex)
{
	if (ex is HostAbortedException)
		throw;

	Log.Fatal(ex, "Host terminated unexpectedly!");
}
finally
{
	Log.CloseAndFlush();
}