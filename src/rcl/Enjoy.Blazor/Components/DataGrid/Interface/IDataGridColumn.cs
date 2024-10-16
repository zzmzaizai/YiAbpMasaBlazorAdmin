namespace Enjoy.Blazor.Components.DataGrid.Internal;

/// <summary>
/// 定义数据列标准
/// </summary>
public partial interface IDataGridColumn : IDataGridFilterColumn
{
    string Id { get; }

    bool Initialized { get; }

    string? GetKey();

    ColumnType GetCategory();

    CultureInfo GetCultureInfo();

    string? GetTitle();

    bool GetVisible();

    bool GetSettable();

    int GetWidth();

    int GetMinWidth();

    int? GetMaxWidth();

    bool GetResizable();

    bool GetReorderable();

    bool GetGroupable();

    bool GetSortable();

    SortDirection GetDirection();

    bool GetTreeSelectable();

    string? GetFormatString();

    bool GetCaseInsensitive();

    DataTableHeaderAlign GetTextAlign();

    DataTableHeaderAlign GetHeaderAlign();

    bool GetTextTruncate();

    RenderFragment? GetColumns();

    RenderFragment<IDataGridFilterColumn>? GetFilterTemplate();

    void SetVisible(bool value);

    void SetKeywords(bool value);

    void SetLogical(LogicalOperator value);

    void SetReorderable(bool value);

    void SetGroupable(bool value);

    void SetSortable(bool value);

    void SetDirection(SortDirection value);

    void SetResizable(bool value);

    void SetWidth(int? value);

	RenderFragment RenderHeaderCell();

    RenderFragment RenderHeaderFilter();

    void SetDepth(int depth);
}