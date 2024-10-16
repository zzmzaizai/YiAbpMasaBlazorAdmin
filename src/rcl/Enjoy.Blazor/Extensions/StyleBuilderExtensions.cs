namespace Enjoy.Blazor.Extensions;

internal static class StyleBuilderExtensions
{
	public static StringBuilder AddClass(this StringBuilder builder, string? value)
	{
		if (!string.IsNullOrEmpty(value))
		{
			if (builder.Length > 0)
			{
				builder.Append(' ');
			}
			builder.Append(value);
		}
		return builder;
	}

	public static StringBuilder AddClass(this StringBuilder builder, string? value, bool when = true)
		=> when ? builder.AddClass(value) : builder;

	public static StringBuilder AddClass(this StringBuilder builder, string? value, Func<bool> when)
		=> builder.AddClass(value, when());

	public static StringBuilder AddClass(this StringBuilder builder, Func<string?> value, bool when = true)
		=> when ? builder.AddClass(value()) : builder;

	public static StringBuilder AddClass(this StringBuilder builder, Func<string?> value, Func<bool> when)
		=> builder.AddClass(value, when());

	public static StringBuilder AddClass(this StringBuilder builder, string? trueValue, string falseValue, bool when)
	{
		if (when)
			return builder.AddClass(trueValue);
		else
			return builder.AddClass(falseValue);
	}

	public static StringBuilder AddClassFromAttributes(this StringBuilder builder, IDictionary<string, object>? additionalAttributes)
	{
		if (additionalAttributes is not null && additionalAttributes.TryGetValue("class", out var @class))
			builder.AddClass(@class?.ToString());

		return builder;
	}

	public static StringBuilder AddStyle(this StringBuilder builder, string? value)
	{
		if (!string.IsNullOrEmpty(value))
		{
			if (builder.Length > 0)
			{
				builder.Append(';');
			}
			builder.Append(value);
		}
		return builder;
	}

	public static StringBuilder AddStyle(this StringBuilder builder, string? value, bool when = true)
		=> when ? builder.AddStyle(value) : builder;

	public static StringBuilder AddStyle(this StringBuilder builder, string? value, Func<bool> when)
		=> builder.AddStyle(value, when());

	public static StringBuilder AddStyle(this StringBuilder builder, Func<string?> value, bool when = true)
		=> when ? builder.AddStyle(value()) : builder;

	public static StringBuilder AddStyle(this StringBuilder builder, Func<string?> value, Func<bool> when)
		=> builder.AddStyle(value, when());

	public static StringBuilder AddStyle(this StringBuilder builder, string? trueValue, string falseValue, bool when)
	{
		if (when)
		{
			return builder.AddStyle(trueValue);
		}
		else
		{
			return builder.AddStyle(falseValue);
		}
	}

	public static StringBuilder AddStyleFromAttributes(this StringBuilder builder, IDictionary<string, object>? additionalAttributes)
	{
		if (additionalAttributes is not null && additionalAttributes.TryGetValue("style", out var style))
			builder.AddStyle(style?.ToString());

		return builder;
	}
}
