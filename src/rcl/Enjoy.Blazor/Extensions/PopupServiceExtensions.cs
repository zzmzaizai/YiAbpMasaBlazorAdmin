namespace Enjoy.Blazor.Extensions;

public static class PopupServiceExtensions
{
	private static readonly ConcurrentDictionary<string, bool> _popupKeys = [];

	/// <summary>
	/// 
	/// </summary>
	/// <param name="service"></param>
	/// <param name="maxWidth"></param>
	/// <param name="childContent"></param>
	/// <param name="isScrolling"></param>
	/// <param name="key"></param>
	/// <returns></returns>
	public static async Task DialogAsync(this IPopupService service, StringNumber maxWidth, RenderFragment<IPopupHandle>? childContent, bool isScrolling, string? key = null)
	{
		if (!string.IsNullOrEmpty(key) && !_popupKeys.TryAdd(key, true))
			return;

		var result = await service.OpenAsync(typeof(PopupDialog), new Dictionary<string, object?>()
			{
				{nameof(PopupDialog.MaxWidth),maxWidth },
				{nameof(PopupDialog.ChildContent),childContent },
				{nameof(PopupDialog.IsScrolling),isScrolling }
			});

		if (result!.Equals(false) && !string.IsNullOrEmpty(key))
		{
			_popupKeys.TryRemove(key, out _);
		}
	}

	/// <summary>
	/// 
	/// </summary>
	/// <typeparam name="TModel"></typeparam>
	/// <param name="service"></param>
	/// <param name="parameters"></param>
	/// <param name="key"></param>
	/// <returns></returns>
	public static async Task EditDialogAsync<TModel>(this IPopupService service, Dictionary<string, object?> parameters, string? key = null)
	{
		if (!string.IsNullOrEmpty(key) && !_popupKeys.TryAdd(key, true))
			return;

		var result = await service.OpenAsync(typeof(PopupEditDialog<TModel>), parameters);

		if (result!.Equals(false) && !string.IsNullOrEmpty(key))
		{
			_popupKeys.TryRemove(key, out _);
		}
	}
}
