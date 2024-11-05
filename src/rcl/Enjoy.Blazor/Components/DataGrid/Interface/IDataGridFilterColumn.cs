namespace Enjoy.Blazor.Components.DataGrid.Internal;
public interface IDataGridFilterColumn
{
    DataGridFilterCondition RowFilter { get; }

    DataGridFilterCondition HeadFilter1 { get; }

    DataGridFilterCondition HeadFilter2 { get; }

    bool GetKeywords();

    bool GetHeadFilterable();

    bool GetRowFilterable();

    bool GetDynamicFilterable();

    LogicalOperator GetLogical();

    IList<DataNode<ComparisonOperator>> GetComparisons(Func<string, string> i18nT);

    IList<DataNode<string?>> GetBoolOrEnumPropertyItems(Func<string, string> i18nT);

    Task ApplyFilterAsync(bool clear);
}