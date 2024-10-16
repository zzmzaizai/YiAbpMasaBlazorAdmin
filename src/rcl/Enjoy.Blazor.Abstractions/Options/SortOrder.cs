namespace Enjoy.Blazor.Abstractions;

/// <summary>
/// 排序描述对象
/// </summary>
/// <param name="Key"> 获得 排序键 </param>
/// <param name="Direction"> 获得 排序方向 </param>
public sealed record SortOrder(string Key, SortDirection Direction);
