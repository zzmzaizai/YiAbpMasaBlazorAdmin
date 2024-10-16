using Masa.Blazor;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Components;
using Microsoft.Extensions.Logging.Abstractions;
using System.Diagnostics.CodeAnalysis;
using Volo.Abp.MultiTenancy;
using Volo.Abp.Users;

namespace Yi.Abp.WebApp.Client;

public abstract class YiAbpPageBase : OwningComponentBase
{
	protected ILogger Logger => LazyLogger.Value;
	private Lazy<ILogger> LazyLogger => new(() => LoggerFactory?.CreateLogger(GetType().FullName!) ?? NullLogger.Instance, true);

	protected ILoggerFactory LoggerFactory => LazyGetRequiredService(ref _loggerFactory)!;
	private ILoggerFactory? _loggerFactory;

	protected IAuthorizationService AuthorizationService => LazyGetRequiredService(ref _authorizationService)!;
	private IAuthorizationService? _authorizationService;

	protected ICurrentUser CurrentUser => LazyGetRequiredService(ref _currentUser)!;
	private ICurrentUser? _currentUser;

	protected ICurrentTenant CurrentTenant => LazyGetRequiredService(ref _currentTenant)!;
	private ICurrentTenant? _currentTenant;

	protected TService LazyGetRequiredService<TService>(ref TService reference) => LazyGetRequiredService(typeof(TService), ref reference);

	protected TRef LazyGetRequiredService<TRef>(Type serviceType, ref TRef reference)
	{
		if (reference == null)
		{
			reference = (TRef)ScopedServices.GetRequiredService(serviceType);
		}

		return reference;
	}

	protected TService? LazyGetService<TService>(ref TService? reference) => LazyGetService(typeof(TService), ref reference);

	protected TRef? LazyGetService<TRef>(Type serviceType, ref TRef? reference)
	{
		reference ??= (TRef?)ScopedServices.GetService(serviceType);

		return reference;
	}

	protected TService LazyGetNonScopedRequiredService<TService>(ref TService reference) => LazyGetNonScopedRequiredService(typeof(TService), ref reference);

	protected TRef LazyGetNonScopedRequiredService<TRef>(Type serviceType, ref TRef reference)
	{
		reference ??= (TRef)NonScopedServices.GetRequiredService(serviceType);

		return reference;
	}

	protected TService? LazyGetNonScopedService<TService>(ref TService? reference) => LazyGetNonScopedService(typeof(TService), ref reference);

	protected TRef? LazyGetNonScopedService<TRef>(Type serviceType, ref TRef? reference)
	{
		reference ??= (TRef?)NonScopedServices.GetService(serviceType);

		return reference;
	}

	[Inject]
	[NotNull]
	protected IServiceProvider? NonScopedServices { get; set; }

	private IPopupService? _popupService;
	protected IPopupService PopupService => LazyGetNonScopedRequiredService(ref _popupService)!;

	protected virtual async Task HandleErrorAsync(Exception exception)
	{
		if (IsDisposed)
		{
			return;
		}

		Logger.LogException(exception);
		await InvokeAsync(async () =>
		{
			await PopupService.EnqueueSnackbarAsync(exception.Message, AlertTypes.Error);
			StateHasChanged();
		});
	}
}
