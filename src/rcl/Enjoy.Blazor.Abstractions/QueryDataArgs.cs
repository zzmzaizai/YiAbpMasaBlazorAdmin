using Microsoft.AspNetCore.Http;
using System.Text.Json;
using System.Text.Json.Serialization;

namespace Enjoy.Blazor.Abstractions;

/// <summary>
/// 分页获得数据请求参数
/// </summary>
public sealed class QueryDataArgs
{
    /// <summary>
    /// 获得/设置 是否需要分页处理
    /// </summary>
    public bool Paging { get; set; }

    /// <summary>
    /// 获得/设置 要跳过的记录数，仅需要分页时使用。
    /// </summary>
    public int Skip { get; set; }

    /// <summary>
    /// 获得/设置 要提取的记录数，仅需要分页时使用。
    /// </summary>
    public int Take { get; set; }

    /// <summary>
    /// 获得/设置 默认逻辑运算操作
    /// </summary>
    public LogicalOperator Logical { get; set; }

    /// <summary>
    /// 获得/设置 关键字筛选条件
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    public string? FilterKeywords { get; set; }

    /// <summary>
    /// 获得/设置 关键字筛选条件
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    public List<FilterCondition>? KeywordsFilters { get; set; }

    /// <summary>
    /// 获得/设置 首行筛选条件
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    public List<FilterCondition>? RowFilters { get; set; }

    /// <summary>
    /// 获得/设置 表头筛选条件
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    public List<FilterCondition>? HeaderFilters { get; set; }

    /// <summary>
    /// 获得/设置 自定义筛选条件
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    public List<FilterCondition>? CustomFilters { get; set; }

    /// <summary>
    /// 获得/设置 动态筛选条件
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    public FilterCondition? DynamicFilter { get; set; }

    /// <summary>
    /// 获得/设置 排序配置
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    public SortOrder[]? Orders { get; set; }

    /// <summary>
    /// Get 参数绑定（只支持分页、关键字查询和排序）
    /// </summary>
    /// <param name="context"></param>
    /// <returns></returns>
    public static ValueTask<QueryDataArgs> BindAsync(HttpContext context)
    {
        var result = new QueryDataArgs();
        if (context.Request.Query.TryGetValue("json", out var json))
        {
            try
            {
                result = JsonSerializer.Deserialize<QueryDataArgs>(json) ?? new();
            }
            catch
            {

            }
        }
        else
        {
            if (context.Request.Query.TryGetValue(nameof(QueryDataArgs.Paging), out var paging))
            {
                result.Paging = "true".Equals(paging.ToString(), StringComparison.OrdinalIgnoreCase);
            }
            if (context.Request.Query.TryGetValue(nameof(QueryDataArgs.Skip), out var skip) &&
                int.TryParse(skip, out var skipValue))
            {
                result.Skip = skipValue;
            }
            if (context.Request.Query.TryGetValue(nameof(QueryDataArgs.Take), out var top) &&
                int.TryParse(top, out var topValue))
            {
                result.Take = topValue;
            }
            if (context.Request.Query.TryGetValue(nameof(QueryDataArgs.Logical), out var logical) &&
                Enum.TryParse<LogicalOperator>(logical, true, out var logicalValue))
            {
                result.Logical = logicalValue;
            }
            if (context.Request.Query.TryGetValue(nameof(QueryDataArgs.FilterKeywords), out var filterKeywords))
            {
                result.FilterKeywords = filterKeywords;
            }
            if (context.Request.Query.TryGetValue(nameof(QueryDataArgs.Orders), out var orders))
            {
                result.Orders = orders.Select(x =>
                {
                    var array = x.Trim().Split(' ');
                    var direction = SortDirection.Unset;

                    if (array.Length > 1)
                    {
                        if ("desc".Equals(array[1], StringComparison.OrdinalIgnoreCase))
                        {
                            direction = SortDirection.Desc;
                        }
                        else if ("desc".Equals(array[1], StringComparison.OrdinalIgnoreCase))
                        {
                            direction = SortDirection.Asc;
                        }
                    }
                    return new SortOrder(array[0], direction);
                }).ToArray();
            }
        }

        return new ValueTask<QueryDataArgs>(result);
    }
}
