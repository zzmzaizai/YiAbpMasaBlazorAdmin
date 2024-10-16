namespace Enjoy.Blazor.Abstractions;


/// <summary>
/// 获得数据结果集合
/// </summary>
public sealed class QueryDataResult<TItem>
{
    public QueryDataResult(int totalCount, ICollection<TItem> items)
    {
        TotalCount = totalCount;
        Items = items;
    }

    /// <summary>
    /// 获得/设置 数据集合总数
    /// </summary>
    public int TotalCount { get; set; }

    /// <summary>
    /// 获得/设置 要显示页码的数据集合
    /// </summary>
    public ICollection<TItem> Items { get; set; } = Array.Empty<TItem>();
}