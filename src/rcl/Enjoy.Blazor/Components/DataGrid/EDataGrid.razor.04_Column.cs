namespace Enjoy.Blazor.Components;

public partial class EDataGrid<TItem>
{
    private int _maxDepth;
    private string? _columnCssVariables;
    private readonly List<DataGridColumn<TItem>> _groupableColumns = [];
    private readonly List<DataGridColumn<TItem>> _reorderableColumns = [];

    internal readonly List<DataGridColumn<TItem>> AllColumns = [];
    internal readonly List<DataGridColumn<TItem>> OrphanColumns = [];
    internal readonly List<DataGridColumn<TItem>> LeafColumns = [];
    internal readonly List<DataGridColumn<TItem>> DataColumns = [];

    internal readonly List<DataGridColumn<TItem>> SortingColumns = [];
    internal readonly List<DataGridColumn<TItem>> GroupingColumns = [];
    internal readonly List<IDataGridColumn> FilterableColumns = [];
	internal readonly List<DataGridColumn<TItem>> SettingColumns = [];

	string? IDataGrid<TItem>.FilterKeywords => FilterKeywords;

    void IDataGrid<TItem>.UpdateFilterKeywords(string? value) => FilterKeywords = value;

	IReadOnlyList<DataGridColumn<TItem>> IDataGrid<TItem>.LeafColumns => LeafColumns;

	IReadOnlyList<DataGridColumn<TItem>> IDataGrid<TItem>.GroupingColumns => GroupingColumns;

	IReadOnlyList<IDataGridColumn> IDataGrid<TItem>.FilterableColumns => FilterableColumns;

	FilterCondition IDataGrid<TItem>.RootFilterCondition => RootFilterCondition;

	public int MaxDepth => _maxDepth;

    internal bool Resizable { get; private set; }

    internal bool Groupable { get; private set; }

    public bool Reorderable { get; private set; }

    internal bool KeywordsFilterable { get; private set; }

    internal bool HeadFilterable { get; private set; }

    internal bool RowFilterable { get; private set; }

    internal bool DynamicFilterable { get; private set; }

    internal string? GroupableIds { get; private set; }

    private void CalculateCssStyles()
    {
        var builder = new StringBuilder();

        for (var index = 0; index < LeafColumns.Count; index++)
        {
            var column = LeafColumns[index];
            var frozen = column.IsFrozen(out var fixedHead, out var fixedTail);
            builder.Append($"--{column.Id}:{column.GetWidth()}px;");
            if (frozen)
            {
                if (fixedTail)
                {
                    var befores = LeafColumns.Where((c, i) => index < i && c.IsTail()).Select(x => $"var(--{x.Id})");
                    var variable = befores.Any() ? $"calc({string.Join(" + ", befores)});" : "0px;";
                    builder.Append($"--{column.Id}-r:{variable}");
                }
                else
                {
                    var afters = LeafColumns.Where((c, i) => index > i && c.IsFixed()).Select(x => $"var(--{x.Id})");
                    var variable = afters.Any() ? $"calc({string.Join(" + ", afters)});" : "0px;";
                    builder.Append($"--{column.Id}-l:{variable}");
                }
            }
        }

        _columnCssVariables = builder.ToString();
    }

    private void FlattenColumn(IEnumerable<DataGridColumn<TItem>> columns, int depth)
    {
        if (depth == 0)
        {
            _maxDepth = 0;
            LeafColumns.Clear();
            DataColumns.Clear();
            FilterableColumns.Clear();

            _groupableColumns.Clear();
            _reorderableColumns.Clear();

            Groupable = false;
            Resizable = false;
            Reorderable = false;
            KeywordsFilterable = false;
            HeadFilterable = false;
            RowFilterable = false;
            DynamicFilterable = false;
        }

        foreach (var column in columns)
        {
            var category = column.GetCategory();
            column.RefreshStateCache();

			if (!column.GetVisible())
            {
                column.SetDepth(0);
                continue;
            }

            if (column.Children.Count > 0)
            {
                FlattenColumn(column.Children, depth + 1);
                column.SetDepth(depth);
            }
            else
            {
                LeafColumns.Add(column);

                if (category == ColumnType.Data)
                    DataColumns.Add(column);

                if (column.GetGroupable())
                    _groupableColumns.Add(column);

                if (column.GetReorderable())
                    _reorderableColumns.Add(column);

                if (column.GetDynamicFilterable())
                    FilterableColumns.Add(column);

                Resizable |= column.GetResizable();
                KeywordsFilterable |= column.GetKeywords();
                HeadFilterable |= column.GetHeadFilterable();
                RowFilterable |= column.GetRowFilterable();
            }

            _maxDepth = Math.Max(_maxDepth, depth);
        }

        if (depth == 0)
        {
            Groupable = _groupableColumns.Count > 0 || GroupingColumns.Count > 0;
            Reorderable = _reorderableColumns.Count > 0;
            DynamicFilterable = FilterableColumns.Count > 0;
        }
    }

    /// <summary>
    /// 构建列
    /// </summary>
    void BuildColumns()
    {
        FlattenColumn(OrphanColumns, 0);
        GroupableIds = string.Join(',', _groupableColumns.Select(x => x.Id));
		CalculateCssStyles();
    }

    /// <summary>
    /// 追加列
    /// </summary>
    /// <param name="column"></param>
    void IDataGrid<TItem>.Add(DataGridColumn<TItem> column)
    {
        if (column.GetParent() == null)
        {
            if (OrphanColumns.Count > 0 && !OrphanColumns.Contains(column))
            {
                var lastIndex = column.GetCategory() switch
                {
                    ColumnType.Grouping or ColumnType.Toggle => OrphanColumns.FindLastIndex(0, x => x.GetCategory() == ColumnType.Grouping),
                    ColumnType.Index => OrphanColumns.FindLastIndex(0, x => x.GetCategory() == ColumnType.Grouping || x.GetCategory() == ColumnType.Toggle),
                    ColumnType.Select => OrphanColumns.FindLastIndex(0, x => x.GetCategory() == ColumnType.Grouping || x.GetCategory() == ColumnType.Toggle || x.GetCategory() == ColumnType.Index),
                    _ => -2,
                };
                if (lastIndex < -1)
                {
                    OrphanColumns.Add(column);
                }
                else
                {
                    var index = lastIndex < 0 ? 0 : lastIndex + 1;
                    OrphanColumns.Insert(index, column);
                }
            }
            else
            {
                OrphanColumns.Add(column);
            }
        }

        if (!AllColumns.Contains(column))
        {
            AllColumns.Add(column);
        }
    }

    /// <summary>
    /// 获取列
    /// </summary>
    /// <param name="id">列唯一标识</param>
    /// <param name="column"></param>
    /// <returns></returns>
    private bool TryGetColumn(string? id, out DataGridColumn<TItem>? column)
    {
        if (string.IsNullOrEmpty(id))
        {
            column = null;
            return false;
        }

        column = AllColumns.SingleOrDefault(x => x.Id == id);
        return column is not null;
    }

	private void DisposeColumn()
    {
        AllColumns.Clear();
        OrphanColumns.Clear();
        LeafColumns.Clear();
        DataColumns.Clear();
        SettingColumns.Clear();
        SortingColumns.Clear();
        GroupingColumns.Clear();
    }

    internal string? ColumnCssVariables => _columnCssVariables;

    int IDataGrid.GetSortIndex(IDataGridColumn column)
    {
        var col = (DataGridColumn<TItem>)column;
        return SortingColumns.IndexOf(col) + 1;
    }

	async Task IDataGrid.Sort(IDataGridColumn column)
	{
		var col = (DataGridColumn<TItem>)column;
		var order = column.GetDirection();

		if (!MultiSort)
		{
			SortingColumns.Clear();
			foreach (var c in AllColumns)
				c.SetDirection(SortDirection.Unset);
		}

		if (order == SortDirection.Desc)
		{
			column.SetDirection(SortDirection.Unset);
			SortingColumns.Remove(col);
		}
		else
		{
			if (order == SortDirection.Asc)
				column.SetDirection(SortDirection.Desc);
			else
				column.SetDirection(SortDirection.Asc);

			if (!SortingColumns.Contains(col))
				SortingColumns.Add(col);
		}
		await RefreshAsync(false);
	}
}
