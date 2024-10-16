namespace Yi.Abp.WebApp;

public class CircuitServicesAccessor
{
	private static readonly AsyncLocal<IServiceProvider?> blazorServices = new();

	public IServiceProvider? Services
	{
		get => blazorServices.Value;
		set => blazorServices.Value = value;
	}
}
