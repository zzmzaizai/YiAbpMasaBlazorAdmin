using System.ComponentModel;

namespace Enjoy.Blazor.Abstractions;

/// <summary>
/// 排序方向
/// </summary>
public enum SortDirection
{
    /// <summary>
    /// 未设置
    /// </summary>
    [Description("未设置")]
    [I18nKey("$Enjoy.SortDirection.UnsetText")]
	Unset,

    /// <summary>
    /// 上升
    /// </summary>
    [Description("从小到大")]
    [I18nKey("$Enjoy.SortDirection.AscText")]
	Asc = 1,

    /// <summary>
    /// 下降
    /// </summary>
    [Description("从大到小")]
    [I18nKey("$Enjoy.SortDirection.DescText")]
	Desc = 2,
}
