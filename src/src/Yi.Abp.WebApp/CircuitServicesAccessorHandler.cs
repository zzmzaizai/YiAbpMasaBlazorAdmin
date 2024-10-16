using Microsoft.AspNetCore.Components.Server.Circuits;

namespace Yi.Abp.WebApp;

public class CircuitServicesAccessorHandler(
	IServiceProvider services, CircuitServicesAccessor servicesAccessor)
	: CircuitHandler
{
	public override Func<CircuitInboundActivityContext, Task> CreateInboundActivityHandler(
		Func<CircuitInboundActivityContext, Task> next) =>
			async context =>
			{
				servicesAccessor.Services = services;
				await next(context);
				servicesAccessor.Services = null;
			};
}
