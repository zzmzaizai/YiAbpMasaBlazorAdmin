using System.ComponentModel;
using System.Reflection;

namespace Enjoy.Blazor.Extensions;

public static class Enum1Extensions
{
	static readonly ConcurrentDictionary<Enum, string> EnumCaches = new();

	public static string GetDescription(this Enum value)
	{
		if (EnumCaches.TryGetValue(value, out var cache))
		{
			return cache;
		}

		List<string> values = [];
		foreach (var item in value.ToString().Split(','))
		{
			var fieldInfo = value.GetType().GetField(item);
			if (fieldInfo is not null)
			{
				values.Add(fieldInfo.GetCustomAttribute<DescriptionAttribute>(true)?.Description ?? item);
			}
			else
			{
				values.Add(item);
			}
		}
		var stringValue = string.Join(',', values);
		EnumCaches.TryAdd(value, stringValue);
		return stringValue;
	}

	public static IList<DataNode<TEnum>> ToEnumList<TEnum>(Func<string, string?>? i18nT = null) where TEnum : struct, Enum
	{
		var list = new List<DataNode<TEnum>>();
		foreach (TEnum value in Enum.GetValues(typeof(TEnum)))
		{
			var config = value.ReadAttribute();
			if (!string.IsNullOrWhiteSpace(config.I18nKey))
			{
				var name = i18nT?.Invoke(config.I18nKey) ?? config.DisplayName ?? config.Description ?? value.ToString();
				list.Add(new DataNode<TEnum>(name, value, config.Symbol));
			}
			else
			{
				var name = config.DisplayName ?? config.Description ?? value.ToString();
				list.Add(new DataNode<TEnum>(name, value, config.Symbol));
			}
		}
		return list;
	}

	public static IList<DataNode<TEnum?>> ToEnumListAll<TEnum>(Func<string, string?>? i18nT = null) where TEnum : struct, Enum
	{
		var nullableName = i18nT?.Invoke(EnjoyI18nKey.NullText) ?? "---";
		var list = new List<DataNode<TEnum?>>() { new(nullableName, null) };
		foreach (TEnum value in Enum.GetValues(typeof(TEnum)))
		{
			var config = value.ReadAttribute();
			if (!string.IsNullOrWhiteSpace(config.I18nKey))
			{
				var name = i18nT?.Invoke(config.I18nKey) ?? config.DisplayName ?? config.Description ?? value.ToString();
				list.Add(new DataNode<TEnum?>(name, value, config.Symbol));
			}
			else
			{
				var name = config.DisplayName ?? config.Description ?? value.ToString();
				list.Add(new DataNode<TEnum?>(name, value, config.Symbol));
			}
		}
		return list;
	}

	public static IList<DataNode<bool>> ToBoolList(Func<string, string?>? i18nT = null)
	{
		return
		[
			new(i18nT?.Invoke(EnjoyI18nKey.BoolValue_TrueText)?? "true", true),
			new(i18nT?.Invoke(EnjoyI18nKey.BoolValue_FalseText) ?? "false", false)
		];
	}

	public static IList<DataNode<bool?>> ToBoolListAll(Func<string, string?>? i18nT = null)
	{
		return
		[
			new(i18nT?.Invoke(EnjoyI18nKey.NullText)?? "?", true),
			new(i18nT?.Invoke(EnjoyI18nKey.BoolValue_TrueText)?? "true", true),
			new(i18nT?.Invoke(EnjoyI18nKey.BoolValue_FalseText) ?? "false", false)
		];
	}

	public static string? True(this bool? @bool, string? text) => @bool == true ? text : null;

	public static string? False(this bool? @bool, string? text) => @bool == false ? text : null;

	public static string? Case(this bool? @bool, string? trueText,string? falseText) => @bool == true ? trueText : falseText;
}
