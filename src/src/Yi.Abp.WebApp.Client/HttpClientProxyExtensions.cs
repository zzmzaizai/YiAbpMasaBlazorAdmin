using Masa.Blazor;
using System.Diagnostics.CodeAnalysis;
using System.Linq.Expressions;
using System.Reflection;
using Volo.Abp.Application.Services;

namespace Yi.Abp.WebApp.Client;

/// <summary>
/// 
/// </summary>
/// <typeparam name="T"></typeparam>
/// <param name="isSuccess"></param>
/// <param name="errorMessage"></param>
/// <param name="data"></param>
public sealed class ApiResult<T>(bool isSuccess, string? errorMessage, T? data)
{
	public bool IsSuccess { get; } = isSuccess;

	public string? ErrorMessage { get; } = errorMessage;

	public T? Data { get; } = data;

	public static ApiResult<T> Success(T? data) => new(true, null, data);

	public static ApiResult<T> Fail(string errorMessage) => new(false, errorMessage, default);
}

/// <summary>
/// 
/// </summary>
/// <typeparam name="T"></typeparam>
/// <param name="isSuccess"></param>
/// <param name="errorMessage"></param>
/// <param name="data"></param>
public sealed class ApiValueResult<T>(bool isSuccess, string? errorMessage, T data)
{
	public bool IsSuccess { get; } = isSuccess;

	public string? ErrorMessage { get; } = errorMessage;

	public T Data { get; } = data;

	public static ApiValueResult<T> Success(T data) => new(true, null, data);

	public static ApiValueResult<T> Fail(T data, string errorMessage) => new(false, errorMessage, data);
}

/// <summary>
/// 
/// </summary>
/// <typeparam name="TService"></typeparam>
/// <param name="service"></param>
/// <param name="popup"></param>
public sealed class ApiCaller<TService>(TService service, IPopupService? popup) where TService : IApplicationService
{
	private readonly IPopupService? _popup = popup;
	private readonly TService _service = service;

	/// <summary>
	/// 
	/// </summary>
	/// <typeparam name="TResult"></typeparam>
	/// <param name="expression"></param>
	/// <param name="alertError"></param>
	/// <returns></returns>
	public ApiResult<TResult> Call<TResult>(Expression<Func<TService, TResult>> expression)
	{
		try
		{
			var func = expression.Compile();
			var result = func!(_service);
			return ApiResult<TResult>.Success(result);
		}
		catch (TargetInvocationException ex)
		{
			return ApiResult<TResult>.Fail(ex.InnerException?.Message ?? ex.Message);
		}
		catch (Exception ex)
		{
			return ApiResult<TResult>.Fail(ex.InnerException?.Message ?? ex.Message);
		}
	}

	/// <summary>
	/// 
	/// </summary>
	/// <typeparam name="TResult"></typeparam>
	/// <param name="expression"></param>
	/// <param name="defaultValue"></param>
	/// <returns></returns>
	public ApiValueResult<TResult> Call<TResult>(Expression<Func<TService, TResult>> expression, TResult defaultValue)
	{
		try
		{
			var func = expression.Compile();
			var data = func!(_service);
			return ApiValueResult<TResult>.Success(data);
		}
		catch (TargetInvocationException ex)
		{
			return ApiValueResult<TResult>.Fail(defaultValue, ex.InnerException?.Message ?? ex.Message);
		}
		catch (Exception ex)
		{
			return ApiValueResult<TResult>.Fail(defaultValue, ex.InnerException?.Message ?? ex.Message);
		}
	}

	/// <summary>
	/// 
	/// </summary>
	/// <typeparam name="TResult"></typeparam>
	/// <param name="expression"></param>
	/// <param name="popupError"></param>
	/// <returns></returns>
	public async Task<ApiResult<TResult>> CallAsync<TResult>(Expression<Func<TService, Task<TResult>>> expression, bool popupError = false)
	{
		var isSuccess = false;
		TResult? result = default;
		string? message = null;

		try
		{
			var func = expression.Compile();
			result = await func(_service);
			isSuccess = true;

			//_service是一个代理对象，不能直接调用，但Compile性能差一点
			//var methodCallExpression = (MethodCallExpression)expression.Body;
			//var methodInfo = methodCallExpression.Method;
			//var func = methodInfo.CreateDelegate<Func<TService, Task<TResult>>>(_service)?.Invoke(_service);
			//result = await func!;
		}
		catch (TargetInvocationException ex)
		{
			message = ex.InnerException?.Message ?? ex.Message;
		}
		catch (Exception ex)
		{
			message = ex.InnerException?.Message ?? ex.Message;
		}

		if (isSuccess)
			return ApiResult<TResult>.Success(result);
		else
		{
			message ??= "API request exception.";

			if (popupError && _popup is not null)
				await _popup.EnqueueSnackbarAsync(message, AlertTypes.Error);

			return ApiResult<TResult>.Fail(message);
		}
	}

	/// <summary>
	/// 
	/// </summary>
	/// <typeparam name="TResult"></typeparam>
	/// <param name="expression"></param>
	/// <param name="defaultValue"></param>
	/// <param name="popupError"></param>
	/// <returns></returns>
	public async Task<ApiValueResult<TResult>> CallAsync<TResult>(Expression<Func<TService, Task<TResult>>> expression, TResult defaultValue, bool popupError = false)
	{
		var isSuccess = false;
		TResult result = defaultValue;
		string? message = null;

		try
		{
			var func = expression.Compile();
			var data = await func(_service);
			isSuccess = true;
		}
		catch (TargetInvocationException ex)
		{
			message = ex.InnerException?.Message ?? ex.Message;
		}
		catch (Exception ex)
		{
			message = ex.InnerException?.Message ?? ex.Message;
		}

		if (isSuccess)
			return ApiValueResult<TResult>.Success(result);
		else
		{
			message ??= "API request exception.";

			if (popupError && _popup is not null)
				await _popup.EnqueueSnackbarAsync(message, AlertTypes.Error);

			return ApiValueResult<TResult>.Fail(defaultValue, message);
		}
	}
}

/// <summary>
/// 
/// </summary>
public static class HttpClientProxyExtensions
{
	/// <summary>
	/// Registers HTTP Client Proxies for all public interfaces
	/// extend the <see cref="IRemoteService"/> interface in the
	/// given <paramref name="assembly"/>.
	/// </summary>
	/// <param name="services">Service collection</param>
	/// <param name="assemblies">The assembly containing the service interfaces</param>
	/// <param name="asDefaultServices">
	/// True, to register the HTTP client proxy as the default implementation for the services.
	/// </param>
	/// <param name="applicationServiceTypes">
	/// Can be set to filter the application service types to be registered.
	/// Default value: All.
	/// </param>
	public static IServiceCollection AddHttpClientProxies(
		[NotNull] this IServiceCollection services,
		[NotNull] IEnumerable<(Assembly Assembly, string remoteServiceConfigurationName)> assemblies,
		bool asDefaultServices = true,
		ApplicationServiceTypes applicationServiceTypes = ApplicationServiceTypes.All)
	{
		foreach (var (assembly, remoteServiceConfigurationName) in assemblies)
		{
			var serviceTypes = assembly
				.GetTypes()
				.Where(serviceType => IsSuitableForClientProxying(serviceType, applicationServiceTypes))
				.ToArray();

			foreach (var serviceType in serviceTypes)
			{
				services
					.AddScoped(typeof(ApiCaller<>).MakeGenericType(serviceType))
					.AddHttpClientProxy(serviceType, remoteServiceConfigurationName, asDefaultServices);
			}
		}
		return services;
	}

	/// <summary>
	/// Checks whether the type is suitable to use with the proxying.
	/// Currently the type is checked statically against some fixed conditions.
	/// </summary>
	/// <param name="type">Type to check</param>
	/// <param name="applicationServiceTypes">Option to filter application service types</param>
	/// <returns>True, if the type is suitable for proxying. Otherwise false.</returns>
	private static bool IsSuitableForClientProxying(
		Type type,
		ApplicationServiceTypes applicationServiceTypes)
	{
		if (!type.IsInterface ||
			!type.IsPublic ||
			type.IsGenericType ||
			!typeof(IRemoteService).IsAssignableFrom(type))
		{
			return false;
		}

		if (applicationServiceTypes == ApplicationServiceTypes.ApplicationServices)
		{
			return !IntegrationServiceAttribute.IsDefinedOrInherited(type);
		}

		if (applicationServiceTypes == ApplicationServiceTypes.IntegrationServices)
		{
			return IntegrationServiceAttribute.IsDefinedOrInherited(type);
		}

		return true;
	}
}