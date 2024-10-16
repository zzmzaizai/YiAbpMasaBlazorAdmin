namespace Enjoy.Blazor.Extensions;

public static class SelectItemExtensions
{
	public static IList<SelectItem<TEnum>> ToEnumItems<TEnum>(Func<string, string?>? i18nT = null) where TEnum : struct, Enum
	{
		var list = new List<SelectItem<TEnum>>();
		foreach (TEnum value in Enum.GetValues(typeof(TEnum)))
		{
			var config = value.ReadAttribute();
			if (!string.IsNullOrWhiteSpace(config.I18nKey))
			{
				var name = i18nT?.Invoke(config.I18nKey) ?? config.DisplayName ?? config.Description ?? value.ToString();
				list.Add(new SelectItem<TEnum>(name, value, config.Symbol));
			}
			else
			{
				var name = config.DisplayName ?? config.Description ?? value.ToString();
				list.Add(new SelectItem<TEnum>(name, value, config.Symbol));
			}
		}
		return list;
	}

	public static IList<SelectItem<TEnum?>> ToEnumItemsWithNull<TEnum>(Func<string, string?>? i18nT = null) where TEnum : struct, Enum
	{
		var nullableName = i18nT?.Invoke(EnjoyI18nKey.NullText) ?? "?";
		var list = new List<SelectItem<TEnum?>>() { new(nullableName, null) };
		foreach (TEnum value in Enum.GetValues(typeof(TEnum)))
		{
			var config = value.ReadAttribute();
			if (!string.IsNullOrWhiteSpace(config.I18nKey))
			{
				var name = i18nT?.Invoke(config.I18nKey) ?? config.DisplayName ?? config.Description ?? value.ToString();
				list.Add(new SelectItem<TEnum?>(name, value, config.Symbol));
			}
			else
			{
				var name = config.DisplayName ?? config.Description ?? value.ToString();
				list.Add(new SelectItem<TEnum?>(name, value, config.Symbol));
			}
		}
		return list;
	}

	public static IList<SelectItem<bool>> ToBooleanItems(Func<string, string?>? i18nT = null)
	{
		return
		[
			new(i18nT?.Invoke(EnjoyI18nKey.BoolValue_TrueText)?? "true", true),
			new(i18nT?.Invoke(EnjoyI18nKey.BoolValue_FalseText) ?? "false", false)
		];
	}

	public static IList<SelectItem<bool?>> ToBooleanItemsWithNull(Func<string, string?>? i18nT = null)
	{
		return
		[
			new(i18nT?.Invoke(EnjoyI18nKey.NullText)?? "?", true),
			new(i18nT?.Invoke(EnjoyI18nKey.BoolValue_TrueText)?? "true", true),
			new(i18nT?.Invoke(EnjoyI18nKey.BoolValue_FalseText) ?? "false", false)
		];
	}
}
