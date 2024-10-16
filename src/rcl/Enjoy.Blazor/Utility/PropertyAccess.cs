using System.ComponentModel.DataAnnotations;
using System.Reflection;

namespace Enjoy.Blazor.Utility;

/// <summary>
/// Class property access tool class
/// </summary>
internal static class PropertyAccess
{
	public static Type? GetPropertyType(Type? type, string? property)
	{
		if (string.IsNullOrEmpty(property) || type is null)
			return null;

		if (property.Contains('.'))
		{
			var part = property.Split('.').FirstOrDefault();
			if (string.IsNullOrEmpty(part))
				return null;

			return GetPropertyType(type.GetProperty(part)?.PropertyType, property.Replace($"{part}.", ""));
		}

		return type.GetProperty(property)?.PropertyType;
	}

	public static object? GetPropertyValue(object? value, string path)
	{
		if (value is null)
			return null;

		Type currentType = value.GetType();

		foreach (string propertyName in path.Split('.'))
		{
			var property = currentType.GetProperty(propertyName);
			if (property is not null)
			{
				if (value is not null)
					value = property.GetValue(value);

				currentType = property.PropertyType;
			}
		}

		return value;
	}

	public static Func<TItem, TValue> Getter<TItem, TValue>(string propertyName)
	{
		var arg = Expression.Parameter(typeof(TItem));

		Expression body = arg;

		foreach (var member in propertyName.Split("."))
			body = Expression.PropertyOrField(body, member);

		body = Expression.Convert(body, typeof(TValue));

		return Expression.Lambda<Func<TItem, TValue>>(body, arg).Compile();
	}

	public static Action<TItem, TValue> Setter<TItem, TValue>(string propertyName)
	{
		var arg1 = Expression.Parameter(typeof(TItem));
		var arg2 = Expression.Parameter(typeof(TValue));

		Expression body = arg1;

		foreach (var member in propertyName.Split("."))
			body = Expression.PropertyOrField(body, member);

		return Expression.Lambda<Action<TItem, TValue>>(Expression.Assign(body, arg2), arg1, arg2).Compile();
	}

	public static IEqualityComparer<TItem>? BuildEqualityComparer<TItem>(string? propertyName, Func<TItem, TItem, bool>? comparer)
	{
		if (comparer is not null)
			return EqualityComparer<TItem>.Create((x, y) => x is not null && y is not null && comparer(x, y));

		if (string.IsNullOrEmpty(propertyName))
			propertyName = "Id";

		var type = typeof(TItem);
		var property = type.GetProperty(propertyName);
		property ??= type.GetProperties().FirstOrDefault(x => x.GetCustomAttributes<KeyAttribute>().Any());
		if (property is not null)
		{
			var n = Expression.Constant(null);
			var x = Expression.Parameter(typeof(TItem?), "x");
			var y = Expression.Parameter(typeof(TItem?), "y");
			var notNull = Expression.And(Expression.NotEqual(x, n), Expression.NotEqual(y, n));
			var equals = Expression.Equal(Expression.Property(x, property), Expression.Property(y, property));
			var lambda = Expression.Lambda<Func<TItem?, TItem?, bool>>(Expression.And(notNull, equals), x, y).Compile();
			return EqualityComparer<TItem>.Create(lambda);
		}

		return null;
	}

	public static Func<TItem, bool>? BuildBoolGetter<TItem>(string? propertyName)
	{
		if (string.IsNullOrEmpty(propertyName))
			return null;

		var property = typeof(TItem).GetProperty(propertyName);
		if (property is null)
			return null;

		var underlyingType = Nullable.GetUnderlyingType(property.PropertyType);
		var valueType = underlyingType ?? property.PropertyType;
		if (valueType != typeof(bool))
			return null;

		var n = Expression.Constant(null);
		var x = Expression.Parameter(typeof(TItem?), "x");

		if (underlyingType is null)
			return Expression.Lambda<Func<TItem, bool>>(Expression.Property(x, property), x).Compile();
		else
		{
			var getter = Expression.Property(x, property);
			var expression = Expression.And(Expression.NotEqual(getter, n), getter);
			return Expression.Lambda<Func<TItem, bool>>(expression, x).Compile();
		}
	}

	public static Func<TItem, ICollection<TItem>?>? BuildCollectionGetter<TItem>(string? propertyName)
	{
		if (string.IsNullOrEmpty(propertyName))
			return null;

		var property = typeof(TItem).GetProperty(propertyName);
		if (property is null)
			return null;

		var underlyingType = Nullable.GetUnderlyingType(property.PropertyType);
		var valueType = underlyingType ?? property.PropertyType;
		if (valueType.IsAssignableTo(typeof(ICollection<TItem>)))
		{
			var x = Expression.Parameter(typeof(TItem?), "x");
			return Expression.Lambda<Func<TItem, ICollection<TItem>?>>(Expression.Property(x, property), x).Compile();
		}

		return null;
	}
}
