using Microsoft.Extensions.Logging;

namespace Enjoy.Blazor.Components;
/// <summary>
/// Js执行器
/// </summary>
public sealed class MJSActuator : IComponent, IHandleAfterRender, IDisposable
{
	bool _isDisposed;
	bool _initialized;
	bool _hasCalledOnAfterRenderOnce;
	RenderHandle _renderHandle;
	IJSObjectReference? _module;

	readonly bool _isBrowser;
	readonly RenderFragment _renderFragment;
	readonly ConcurrentQueue<Func<ValueTask>> _funcs;

	[Inject]
	[NotNull]
	ILogger<MJSActuator>? Logger { get; set; }

	[Inject]
	[NotNull]
	IJSRuntime? JSRuntime { get; set; }

	public MJSActuator()
	{
		_funcs = new();
		_renderFragment = new RenderFragment(__builder => { });
		_isBrowser = OperatingSystem.IsBrowser();
	}

	void StateHasChanged()
	{
		try
		{
			_renderHandle.Render(_renderFragment);
		}
		catch (Exception ex)
		{
			Logger.LogError(ex, ex.Message);
			throw;
		}
	}

	void IComponent.Attach(RenderHandle renderHandle)
	{
		if (_renderHandle.IsInitialized)
		{
			throw new InvalidOperationException("The render handle is already set. Cannot initialize a ComponentBase more than once.");
		}

		_renderHandle = renderHandle;
	}

	Task IComponent.SetParametersAsync(ParameterView parameters)
	{
		//parameters.SetParameterProperties(this);
		if (!_initialized)
		{
			_initialized = true;
			StateHasChanged();
		}
		return Task.CompletedTask;
	}

	async Task IHandleAfterRender.OnAfterRenderAsync()
	{
		if (_hasCalledOnAfterRenderOnce)
		{
			var i = _funcs.Count;
			while (i > 0)
			{
				if (_funcs.TryDequeue(out var func))
				{
					try
					{
						await func();
					}
					catch (Exception ex)
					{
						Logger.LogError(ex, ex.Message);
					}
				}
				i--;
			}
		}
		else
		{
			_hasCalledOnAfterRenderOnce = true;
		}
	}

	/// <summary>
	/// Load JS module
	/// </summary>
	/// <param name="callAfterRender">是否在OnAfterRender中执行</param>
	/// <param name="modulePath">Js模块路径</param>
	/// <returns></returns>
	public async ValueTask ImportAsync(bool callAfterRender, string modulePath)
	{
		ObjectDisposedException.ThrowIf(_isDisposed, nameof(MJSActuator));

		if (_isBrowser || callAfterRender)
		{
			_module = await JSRuntime.InvokeAsync<IJSObjectReference>("import", modulePath);
		}
		else
		{
			var source = new TaskCompletionSource();
			_funcs.Enqueue(async () =>
			{
				try
				{
					_module = await JSRuntime.InvokeAsync<IJSObjectReference>("import", modulePath);
					source.SetResult();
				}
				catch (Exception ex)
				{
					Logger.LogError(ex, ex.Message);
					source.SetException(ex);
				}
			});

			await _renderHandle.Dispatcher.InvokeAsync(StateHasChanged);
			await source.Task;
		}
	}

	/// <summary>
	/// Invokes the specified JavaScript function asynchronously.
	/// </summary>
	/// <typeparam name="TValue">返回类型</typeparam>
	/// <param name="callAfterRender">是否在OnAfterRender中执行</param>
	/// <param name="identifier">JS方法标识</param>
	/// <param name="args">JS执行参数</param>
	/// <returns></returns>
	public async ValueTask<TValue> InvokeAsync<TValue>(bool callAfterRender, string identifier, params object?[]? args)
	{
		ObjectDisposedException.ThrowIf(_isDisposed, nameof(MJSActuator));

		if (_isBrowser || callAfterRender)
		{
			return await JSRuntime.InvokeAsync<TValue>(identifier, args);
		}
		else
		{
			var source = new TaskCompletionSource<TValue>();
			_funcs.Enqueue(async () =>
			{
				try
				{
					var result = await JSRuntime.InvokeAsync<TValue>(identifier, args);
					source.SetResult(result);
				}
				catch (Exception ex)
				{
					Logger.LogError(ex, ex.Message);
					source.SetException(ex);
				}
			});

			await _renderHandle.Dispatcher.InvokeAsync(StateHasChanged);
			return await source.Task;
		}
	}

	/// <summary>
	/// Invokes the specified JavaScript function asynchronously.
	/// </summary>
	/// <typeparam name="TValue"></typeparam>
	/// <param name="callAfterRender">是否在OnAfterRender中执行</param>
	/// <param name="identifier">JS方法标识</param>
	/// <param name="cancellationToken">撤销token</param>
	/// <param name="args">JS执行参数</param>
	/// <returns></returns>
	public async ValueTask<TValue> InvokeAsync<TValue>(bool callAfterRender, string identifier, CancellationToken cancellationToken, params object?[]? args)
	{
		ObjectDisposedException.ThrowIf(_isDisposed, nameof(MJSActuator));

		if (_isBrowser || callAfterRender)
		{
			return await JSRuntime.InvokeAsync<TValue>(identifier, cancellationToken, args);
		}
		else
		{
			var source = new TaskCompletionSource<TValue>();
			_funcs.Enqueue(async () =>
			{
				try
				{
					var result = await JSRuntime.InvokeAsync<TValue>(identifier, cancellationToken, args);
					source.SetResult(result);
				}
				catch (Exception ex)
				{
					Logger.LogError(ex, ex.Message);
					source.SetException(ex);
				}
			});

			await _renderHandle.Dispatcher.InvokeAsync(StateHasChanged);
			return await source.Task;
		}
	}

	/// <summary>
	/// Invokes the specified JavaScript function asynchronously.
	/// </summary>
	/// <typeparam name="TValue">返回类型</typeparam>
	/// <param name="callAfterRender">是否在OnAfterRender中执行</param>
	/// <param name="identifier">JS方法标识</param>
	/// <param name="args">JS执行参数</param>
	/// <returns></returns>
	public async ValueTask<TValue> InvokeModuleAsync<TValue>(bool callAfterRender, string identifier, params object?[]? args)
	{
		ObjectDisposedException.ThrowIf(_isDisposed, nameof(MJSActuator));
		if (_module is null)
		{
			throw new NullReferenceException("The js module not loaded.");
		}

		if (_isBrowser || callAfterRender)
		{
			return await _module.InvokeAsync<TValue>(identifier, args);
		}
		else
		{
			var source = new TaskCompletionSource<TValue>();
			_funcs.Enqueue(async () =>
			{
				try
				{
					var result = await _module.InvokeAsync<TValue>(identifier, args);
					source.SetResult(result);
				}
				catch (Exception ex)
				{
					Logger.LogError(ex, ex.Message);
					source.SetException(ex);
				}
			});

			await _renderHandle.Dispatcher.InvokeAsync(StateHasChanged);
			return await source.Task;
		}
	}

	/// <summary>
	/// Invokes the specified JavaScript function asynchronously.
	/// </summary>
	/// <typeparam name="TValue"></typeparam>
	/// <param name="module">Js模块</param>
	/// <param name="callAfterRender">是否在OnAfterRender中执行</param>
	/// <param name="identifier">JS方法标识</param>
	/// <param name="cancellationToken">撤销token</param>
	/// <param name="args">JS执行参数</param>
	/// <returns></returns>
	public async ValueTask<TValue> InvokeModuleAsync<TValue>(bool callAfterRender, string identifier, CancellationToken cancellationToken, params object?[]? args)
	{
		ObjectDisposedException.ThrowIf(_isDisposed, nameof(MJSActuator));
		if (_module is null)
		{
			throw new NullReferenceException("The js module not loaded.");
		}

		if (_isBrowser || callAfterRender)
		{
			return await _module.InvokeAsync<TValue>(identifier, cancellationToken, args);
		}
		else
		{
			var source = new TaskCompletionSource<TValue>();
			_funcs.Enqueue(async () =>
			{
				try
				{
					var result = await _module.InvokeAsync<TValue>(identifier, cancellationToken, args);
					source.SetResult(result);
				}
				catch (Exception ex)
				{
					Logger.LogError(ex, ex.Message);
					source.SetException(ex);
				}
			});

			await _renderHandle.Dispatcher.InvokeAsync(StateHasChanged);
			return await source.Task;
		}
	}

	void IDisposable.Dispose()
	{
		_isDisposed = true;
		GC.SuppressFinalize(this);
	}
}