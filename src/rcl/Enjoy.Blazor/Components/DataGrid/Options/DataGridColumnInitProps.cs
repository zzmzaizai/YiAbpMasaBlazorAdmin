namespace Enjoy.Blazor.Components.DataGrid.Internal;

/// <summary>
/// <see cref="EDataGrid{TItem}" /> 组件列参数 
/// </summary>
public class DataGridColumnInitProps
{
    /// <summary>
    /// 获得/设置 第1个筛选值
    /// </summary>
    public object? RowFilterValue { get; set; }

    /// <summary>
    /// 获得/设置 第1个筛选操作符
    /// </summary>
    public ComparisonOperator RowFilterComparison { get; set; }

    /// <summary>
    /// 获取 逻辑运算操作符
    /// </summary>
    public LogicalOperator HeadFilterLogicaler { get; set; }

    /// <summary>
    /// 获得/设置 第1个筛选值
    /// </summary>
    public object? HeadFilter1Value { get; set; }

    /// <summary>
    /// 获得/设置 第1个筛选操作符
    /// </summary>
    public ComparisonOperator HeadFilter1Comparison { get; set; }

    /// <summary>
    /// 获得/设置 第2个筛选值
    /// </summary>
    public object? HeadFilter2Value { get; set; }

    /// <summary>
    /// 获得/设置 第2个筛选操作符
    /// </summary>
    public ComparisonOperator HeadFilter2Comparison { get; set; }
}
