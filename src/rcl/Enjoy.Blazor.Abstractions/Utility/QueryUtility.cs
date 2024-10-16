using System.Collections;
using System.Collections.Concurrent;
using System.Globalization;
using System.Linq.Expressions;
using System.Reflection;
using System.Text.Json;

namespace Enjoy.Blazor.Abstractions;

/// <summary>
/// 查询工具类
/// </summary>
public static class QueryUtility
{
    private static readonly ConcurrentDictionary<string, PropertyCache> PropertyCaches;
    private static readonly Type DateTimeOffsetType;
    private static readonly Type DateTimeType;
    //private static readonly Type DateOnlyType;
    //private static readonly Type TimeOnlyType;
    private static readonly Type TimeSpanType;
    private static readonly Type StringType;
    private static readonly Type LongType;
    private static readonly Type GuidType;
    private static readonly Type BoolType;
    private static readonly Type BaseKeySelectorType;
    private static readonly MethodInfo OrderByMethodInfo;
    private static readonly MethodInfo ThenByMethodInfo;
    private static readonly MethodInfo OrderByDescendingMethodInfo;
    private static readonly MethodInfo ThenByDescendingMethodInfo;

    static QueryUtility()
    {
        var methods = typeof(Queryable).GetMethods()
             .Where(method => method.IsGenericMethodDefinition)
             .Where(method => method.GetGenericArguments().Length == 2)
             .Where(method => method.GetParameters().Length == 2)
             .ToList();

        PropertyCaches = new();
        DateTimeOffsetType = typeof(DateTimeOffset);
        DateTimeType = typeof(DateTime);
        //DateOnlyType = typeof(DateOnly);
        //TimeOnlyType = typeof(TimeOnly);
        TimeSpanType = typeof(TimeSpan);
        StringType = typeof(string);
        LongType = typeof(long);
        GuidType = typeof(Guid);
        BoolType = typeof(bool);
        BaseKeySelectorType = typeof(Func<,>);
        OrderByMethodInfo = methods.Single(x => x.Name == nameof(Queryable.OrderBy));
        ThenByMethodInfo = methods.Single(x => x.Name == nameof(Queryable.ThenBy));
        OrderByDescendingMethodInfo = methods.Single(x => x.Name == nameof(Queryable.OrderByDescending));
        ThenByDescendingMethodInfo = methods.Single(x => x.Name == nameof(Queryable.ThenByDescending));
    }

    private class ComboExpressionVisitor(ParameterExpression parameter) : ExpressionVisitor
    {
        ParameterExpression Parameter { get; set; } = parameter;

        protected override Expression VisitParameter(ParameterExpression parameter) => Parameter;
    }

    private record PropertyCache(Type ModelType, IEnumerable<PropertyInfo> Properties, Type ValueType, bool Nullable, bool IsString);

    public static object? ChangeType(object? value, Type? type, IFormatProvider? provider = null)
    {
        var culture = provider ?? CultureInfo.InvariantCulture;
        if (value is null || type is null)
            return null;
        
        var underlyingType = Nullable.GetUnderlyingType(type);
        var valueType = value.GetType();
        var underlyingValueType = Nullable.GetUnderlyingType(valueType);
        if (type == valueType)
            return value;

        if (type.IsGenericType)
        {
            if (underlyingType is not null)
                return ChangeType(value, underlyingType, culture);

            if (!type.IsInterface)
            {
                var innerType = type.GetGenericArguments()[0];
                var innerValue = ChangeType(value, innerType, culture);
                return Activator.CreateInstance(type, [innerValue]);
            }
        }
        else if (type == BoolType)
        {
            var str = value.ToString();
            if (string.IsNullOrEmpty(str))
                return null;
            else if (str == "1" || str.Equals("true", StringComparison.OrdinalIgnoreCase))
                return true;
            else if (str == "0" || str.Equals("false", StringComparison.OrdinalIgnoreCase))
                return false;
        }
        else if (type == GuidType && Guid.TryParseExact(value.ToString(), null, out Guid result))
        {
            return result;
        }
        else if (type.IsEnum && Enum.IsDefined(type, value))
        {
            return Enum.Parse(type, value.ToString());
        }
        else if (value is IConvertible)
        {
            return Convert.ChangeType(value, type, culture);
        }
        else if (type == DateTimeOffsetType)
        {
            switch (value)
            {
                case DateTime date:
                    return new DateTimeOffset(date);
                //case DateOnly day:
                //    return new DateTimeOffset(day.Year, day.Month, day.Day, 0, 0, 0, TimeSpan.Zero);
                //case TimeOnly time:
                //    return new DateTimeOffset(0, 0, 0, time.Hour, time.Minute, time.Second, TimeSpan.Zero);
                case TimeSpan span:
                    return new DateTimeOffset(0, 0, 0, 0, 0, 0, span);
                case long ticks:
                    return new DateTimeOffset(ticks, TimeSpan.Zero);
                default:
                    if (DateTimeOffset.TryParse(value.ToString(), culture, DateTimeStyles.None, out var dateTimeOffsetValue))
                    {
                        return dateTimeOffsetValue;
                    }
                    break;
            }
        }
        else if (type == DateTimeType)
        {
            switch (value)
            {
                //case DateOnly day:
                //    return new DateTime(day.Year, day.Month, day.Day, 0, 0, 0);
                //case TimeOnly time:
                //    return new DateTime(0, 0, 0, time.Hour, time.Minute, time.Second);
                case TimeSpan span:
                    return new DateTime(span.Ticks);
                case long ticks:
                    return new DateTime(ticks);
                default:
                    if (DateTime.TryParse(value.ToString(), culture, DateTimeStyles.None, out var dateTimeValue))
                    {
                        return dateTimeValue;
                    }
                    break;
            }
        }
        else if (type.IsArray)
        {
            var val = value.ToString();
            if (string.IsNullOrEmpty(val))
                return null;

            try
            {
                return JsonSerializer.Deserialize(val, type);
            }
            catch { }
        }
        else if (value is DateTimeOffset offsetValue)
        {
			if (type == TimeSpanType)
			{
				return new TimeSpan(offsetValue.Ticks);
			}
			//else if (type == DateOnlyType)
            //{
            // return offsetValue.DateTime;
            //}
            //else if (type == DateOnlyType)
            //{
            //    return DateOnly.FromDateTime(offsetValue.DateTime);
            //}
            //else if (type == TimeOnlyType)
            //{
            //    return TimeOnly.FromDateTime(offsetValue.DateTime);
            //}
            else if (type == LongType)
            {
                return offsetValue.Ticks;
            }
            else if (type == StringType)
            {
                return offsetValue.ToString(culture);
            }
        }
        else if ((underlyingValueType ?? valueType).IsArray && (underlyingType ?? type) == StringType)
        {
            try
            {
                return JsonSerializer.Serialize(value, type);
            }
            catch { }
        }

        return null;
    }

    private static PropertyCache? GetPropertyCache(Type modelType, string propertyName)
    {
        var key = $"{modelType.FullName}_{propertyName}";
        if (PropertyCaches.TryGetValue(key, out var cache))
            return cache;

        var list = new List<PropertyInfo>();
        PropertyInfo? property = null;
        foreach (var name in propertyName.Split('.'))
        {
            property = property is null
                ? modelType.GetRuntimeProperty(name)
                : property.PropertyType.GetRuntimeProperty(name);

            if (property is not null)
                list.Add(property);
        }

        if (property is not null)
        {
            var underlyingType = Nullable.GetUnderlyingType(property.PropertyType);
            var nullable = underlyingType is not null;
            var isString = underlyingType == typeof(string);
            cache = new PropertyCache(modelType, list, property.PropertyType, nullable, isString);
            PropertyCaches.AddOrUpdate(key, cache, (key, value) => value);
            return cache;
        }

        return null;
    }

    private static MemberExpression? CreateMemberExpression(ParameterExpression parameter, PropertyCache cache)
    {
        //因为 parameter 存在作用域，MemberExpression无法被缓存
        MemberExpression? expression = null;
        foreach (var property in cache.Properties)
        {
            expression = expression is null
                ? Expression.Property(parameter, property)
                : Expression.Property(expression, property);
        }

        return expression;
    }

    private static Expression<Func<TItem, bool>> BuildExpression<TItem>(FilterCondition filter)
    {
        if (filter.Key is null || string.IsNullOrEmpty(filter.Key))
            return x => true;

        var modelType = typeof(TItem);
        var cache = GetPropertyCache(modelType, filter.Key);
        if (cache is null)
            return x => true;

        var parameter = Expression.Parameter(modelType, "x");
        var left = CreateMemberExpression(parameter, cache);
        if (left is null)
			return x => true;

		var valueType = !cache!.IsString && (filter.Comparison == ComparisonOperator.In || filter.Comparison == ComparisonOperator.NotIn)
            ? cache.ValueType.MakeArrayType()
            : cache.ValueType;
        var value = ChangeType(filter.Value, valueType)
            ?? throw new InvalidOperationException($"{filter.Key}:{filter.Value} cannot convert to {valueType}.");

        Expression right = Expression.Constant(value);
        if (cache.Nullable)
            right = Expression.Convert(right, cache.ValueType);
        
        var comparison = filter.CaseInsensitive == true ? StringComparison.OrdinalIgnoreCase : StringComparison.Ordinal;
        var expression = filter.Comparison switch
        {
            ComparisonOperator.Equal => Expression.Equal(left, right),
            ComparisonOperator.NotEqual => Expression.NotEqual(left, right),
            ComparisonOperator.LessThan => Expression.LessThan(left, right),
            ComparisonOperator.LessThanOrEqual => Expression.LessThanOrEqual(left, right),
            ComparisonOperator.GreaterThan => Expression.GreaterThan(left, right),
            ComparisonOperator.GreaterThanOrEqual => Expression.GreaterThanOrEqual(left, right),
            ComparisonOperator.IsNull => Expression.Equal(left, Expression.Constant(null)),
            ComparisonOperator.IsNotNull => Expression.NotEqual(left, Expression.Constant(null)),
            ComparisonOperator.Contains => Contains(valueType, cache.Nullable, comparison, left, right),
            ComparisonOperator.NotContains => NotContains(valueType, cache.Nullable, comparison, left, right),
            ComparisonOperator.In => Contains(valueType, true, comparison, right, left),
            ComparisonOperator.NotIn => NotContains(valueType, true, comparison, right, left),
            ComparisonOperator.StartsWith => StartsWith(valueType, cache.Nullable, comparison, left, right),
            ComparisonOperator.EndsWith => EndsWith(valueType, cache.Nullable, comparison, left, right),
            ComparisonOperator.IsEmpty => IsNullOrEmpty(valueType, left),
            ComparisonOperator.IsNotEmpty => IsNotNullOrWhiteSpace(valueType, left),
            _ => null
        };

        return expression is null
            ? throw new InvalidOperationException($"the model {modelType.Name} not support {filter.Comparison} the property {filter.Key} to {filter.Value}.")
            : Expression.Lambda<Func<TItem, bool>>(expression, parameter);

        static Expression? Contains(Type type, bool nullable, StringComparison comparison, Expression left, Expression right)
        {
            if (typeof(ICollection).IsAssignableFrom(type))
            {
                var method = type.GetMethod(nameof(string.Contains), type.GenericTypeArguments)!;
                return nullable
                    ? Expression.AndAlso(Expression.NotEqual(left, Expression.Constant(null)), Expression.Call(left, method, right))
                    : Expression.Call(left, method, right);
            }
            else if (type == typeof(string))
            {
                var ordinal = Expression.Constant(comparison);
                var methodInfo = type.GetMethod(nameof(string.Contains), new Type[] { typeof(string), typeof(StringComparison) })!;
                return nullable
                    ? Expression.AndAlso(Expression.NotEqual(left, Expression.Constant(null)), Expression.Call(left, methodInfo, right, ordinal))
                    : Expression.Call(left, methodInfo, right, ordinal);
            }

            return null;
        }

        static Expression? NotContains(Type type, bool nullable, StringComparison comparison, Expression left, Expression right)
        {
            var expression = Contains(type, nullable, comparison, left, right);
            return expression is null ? null : Expression.Not(expression);
        }

        static Expression? StartsWith(Type type, bool nullable, StringComparison comparison, Expression left, Expression right)
        {
            if (type == typeof(string))
            {
                var ordinal = Expression.Constant(comparison);
                var methodInfo = type.GetMethod(nameof(string.StartsWith), [typeof(string), typeof(StringComparison)])!;
                return nullable
                    ? Expression.AndAlso(Expression.NotEqual(left, Expression.Constant(null)), Expression.Call(left, methodInfo, right, ordinal))
                    : Expression.Call(left, methodInfo, right, ordinal);
            }

            return null;
        }

        static Expression? EndsWith(Type type, bool nullable, StringComparison comparison, Expression left, Expression right)
        {
            if (type == typeof(string))
            {
                var ordinal = Expression.Constant(comparison);
                var methodInfo = type.GetMethod(nameof(string.EndsWith), new Type[] { typeof(string), typeof(StringComparison) })!;
                return nullable
                    ? Expression.AndAlso(Expression.NotEqual(left, Expression.Constant(null)), Expression.Call(left, methodInfo, right, ordinal))
                    : Expression.Call(left, methodInfo, right, ordinal);
            }

            return null;
        }

        static Expression? IsNullOrEmpty(Type type, Expression left)
        {
            if (type == typeof(string))
            {
                var methodInfo = type.GetMethod(nameof(string.IsNullOrEmpty), [typeof(string)])!;
                return Expression.Call(left, methodInfo);
            }

            return null;
        }

        static Expression? IsNotNullOrWhiteSpace(Type type, Expression left)
        {
            var expression = IsNullOrEmpty(type, left);
            return expression is null ? null : Expression.Not(expression);
        }
    }

    private static Expression<Func<TItem, bool>> BuildFilterLambda<TItem>(IEnumerable<FilterCondition> filters, LogicalOperator logic)
    {
        var expressionList = new List<Expression<Func<TItem, bool>>>();
        foreach (var filter in filters)
        {
            if (filter.Filters is not null)
            {
                expressionList.Add(BuildFilterLambda<TItem>(filter.Filters, filter.Logical));
            }
            else
            {
                expressionList.Add(BuildExpression<TItem>(filter));
            }
        }
        return ExpressionAndLambda(expressionList, logic);
    }

    private static Expression<Func<TItem, bool>> ExpressionAndLambda<TItem>(IEnumerable<Expression<Func<TItem, bool>>> expressions, LogicalOperator logic)
    {
        Expression<Func<TItem, bool>>? result = null;
        if (expressions.Any())
        {
            var parameter = Expression.Parameter(typeof(TItem), "x");
            var visitor = new ComboExpressionVisitor(parameter);

            foreach (var exp in expressions)
            {
                if (result is null)
                {
                    result = exp;
                    continue;
                }

                var left = visitor.Visit(result.Body);
                var right = visitor.Visit(exp.Body);
                result = logic == LogicalOperator.And
                    ? Expression.Lambda<Func<TItem, bool>>(Expression.AndAlso(left, right), parameter)
                    : Expression.Lambda<Func<TItem, bool>>(Expression.OrElse(left, right), parameter);
            }
        }
        return result ?? (x => true);
    }

    /// <summary>
    /// 根据请求参数筛选数据
    /// </summary>
    /// <typeparam name="TItem">筛选对象</typeparam>
    /// <param name="query">筛选集合</param>
    /// <param name="args">筛选参数</param>
    /// <returns></returns>
    public static IQueryable<TItem> FilterBy<TItem>(IQueryable<TItem> query, QueryDataArgs args)
    {
        var expressionList = new List<Expression<Func<TItem, bool>>>();
        if (args.HeaderFilters?.Count > 0)
        {
            foreach (var filter in args.HeaderFilters)
            {
                var expression = filter.Filters?.Count > 0
                    ? BuildFilterLambda<TItem>(filter.Filters, filter.Logical)
                    : BuildExpression<TItem>(filter);

                expressionList.Add(expression);
            }
        }

        if (args.RowFilters?.Count > 0)
            foreach (var filter in args.RowFilters)
                expressionList.Add(BuildExpression<TItem>(filter));
        
        if (args.KeywordsFilters?.Count > 0)
            foreach (var filter in args.KeywordsFilters)
                expressionList.Add(BuildExpression<TItem>(filter));
            
        if (args.CustomFilters?.Count > 0)
        {
            foreach (var filter in args.CustomFilters)
			{
				var expression = filter.Filters?.Count > 0
					? BuildFilterLambda<TItem>(filter.Filters, filter.Logical)
					: BuildExpression<TItem>(filter);

				expressionList.Add(expression);
			}
        }

        if (args.DynamicFilter is not null)
        {
            if (args.DynamicFilter.Filters?.Count > 0)
            {
                foreach (var filter in args.DynamicFilter.Filters)
                {
                    var expression = filter.Filters is not null
                        ? BuildFilterLambda<TItem>(filter.Filters, filter.Logical)
                        : BuildExpression<TItem>(filter);

                    expressionList.Add(expression);
                }
            }
            else
                expressionList.Add(BuildExpression<TItem>(args.DynamicFilter));
        }

        var lambda = ExpressionAndLambda(expressionList, args.Logical);

        Console.WriteLine("---------------------------------------");
        Console.WriteLine("args:");
        Console.WriteLine(JsonSerializer.Serialize(args));
        Console.WriteLine("where");
        Console.WriteLine(lambda.ToString());
        Console.WriteLine("---------------------------------------");

        return query.Where(lambda);
    }

    /// <summary>
    /// 根据属性进行排序
    /// </summary>
    /// <typeparam name="TItem">排序对象</typeparam>
    /// <param name="query">排序集合</param>
    /// <param name="sortOrders">排序键</param>
    /// <returns></returns>
    public static IQueryable<TItem> OrderBy<TItem>(IQueryable<TItem> query, IEnumerable<SortOrder>? sortOrders)
    {
        if (sortOrders is null)
            return query;

        object result = query;
        var modelType = typeof(TItem);
        var parameter = Expression.Parameter(modelType, "x");
        var isOrdered = false;
        foreach (var sortOrder in sortOrders)
        {
            if (sortOrder.Direction == SortDirection.Unset)
                continue;

            var cache = GetPropertyCache(modelType, sortOrder.Key);
            if (cache is null)
                continue;

            var left = CreateMemberExpression(parameter, cache);
            if (left is null)
                continue;

            var keySelector = BaseKeySelectorType.MakeGenericType(typeof(TItem), cache.ValueType);
            var lambda = Expression.Lambda(keySelector, left, parameter);
            var methodInfo = sortOrder.Direction == SortDirection.Desc
                ? (isOrdered ? ThenByDescendingMethodInfo : OrderByDescendingMethodInfo)
                : (isOrdered ? ThenByMethodInfo : OrderByMethodInfo);

            result = methodInfo.MakeGenericMethod(modelType, cache.ValueType).Invoke(null, [result, lambda])!;
            isOrdered = true;
        }

        return (IQueryable<TItem>)result;
    }
}
