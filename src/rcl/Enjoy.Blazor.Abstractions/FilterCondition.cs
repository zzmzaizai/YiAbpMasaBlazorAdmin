using System.Text.Json.Serialization;

namespace Enjoy.Blazor.Abstractions;

/// <summary>
/// 过滤条件
/// </summary>
public class FilterCondition
{
    /// <summary>
    /// 获得 与其它条件之间的逻辑关系 
    /// </summary>
    public virtual LogicalOperator Logical { get; set; }

    /// <summary>
    /// 获得 条件键
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    public virtual string? Key { get; set; }

    /// <summary>
    /// 获得 条件比较符
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingDefault)]
    public virtual ComparisonOperator Comparison { get; set; }

    /// <summary>
    /// 获得 是否不区分大小写
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    public virtual bool? CaseInsensitive { get; set; }

    /// <summary>
    /// 获得 筛选值
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    public virtual string? Value { get; set; }

    /// <summary>
    /// 获得 子筛选
    /// </summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    public virtual ICollection<FilterCondition>? Filters { get; set; }

    public virtual bool IsNoNeedToSetValue()
    {
        return Comparison == ComparisonOperator.IsNull ||
            Comparison == ComparisonOperator.IsNotNull ||
            Comparison == ComparisonOperator.IsEmpty ||
            Comparison == ComparisonOperator.IsNotEmpty;
    }

    public virtual bool IsActive() => Comparison != ComparisonOperator.Unset && (IsNoNeedToSetValue() || Value is not null);

    public virtual void Reset()
    {
        Value = null;
        Comparison = ComparisonOperator.Unset;
    }
}