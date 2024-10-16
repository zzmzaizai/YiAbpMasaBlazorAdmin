namespace Enjoy.Blazor.Components.DataGrid.Internal;

/// <summary>
/// Used to bind a row of data
/// </summary>
/// <typeparam name="TItem"></typeparam>
public class DataGridRowContext<TItem>
{
	internal event Action? OnFormReset;
	internal event Func<bool>? OnFormValidate;
	internal event Func<Task>? OnRefreshState;

    /// <summary>
    /// Indicate whether a new node has been inserted (not from a query)
    /// </summary>
    internal bool Adding { get; }

    /// <summary>
    /// Indicate the level of the current data node
    /// </summary>
    internal int Level { get; }

    /// <summary>
    /// Row index, starting from 0
    /// </summary>
    internal int Index { get; }

    /// <summary>
    /// The name of the column, in the format of parent node - Level. index, such as r-0.0-1.0
    /// </summary>
    internal string Name { get; }

    internal DataGridRowContext<TItem>? Parent { get; }

    [NotNull]
    public TItem Data { get; internal set; }

	internal TItem? EditData { get; set; }

	/// <summary>
	/// Indicate the selected status of the current row
	/// </summary>
	internal bool Selected { get; set; }

    /// <summary>
    /// Indicate whether some child nodes of the current row have been selected
    /// </summary>
    internal bool Indeterminate { get; set; }

    internal List<DataGridRowContext<TItem>>? Children { get; set; }

	/// <summary>
	/// Indicate whether it is in editing state
	/// </summary>
	internal bool Editing { get; set; }

	/// <summary>
	/// Indicate whether to expand the content of the operation
	/// </summary>
	internal bool Opened { get; set; }

	/// <summary>
	/// Indicate whether the child node data has been loaded completely
	/// </summary>
	internal bool Loaded { get; set; }

	/// <summary>
	/// Indicate whether to expand child node rows
	/// </summary>
	internal bool Expanded { get; set; }

	internal bool Locking { get; set; }

	internal bool EditLoading { get; set; }

	/// <summary>
	/// Indicate whether to show the detail content
	/// </summary>
	internal bool ShowDetail => Opened && !Editing && !Adding;

	internal bool HasChildren { get; set; }

    /// <summary>
    /// 
    /// </summary>
    /// <param name="data"></param>
    /// <param name="level"></param>
    /// <param name="index"></param>
    /// <param name="parent"></param>
    /// <exception cref="ArgumentNullException"></exception>
    internal DataGridRowContext(TItem data, int level, int index, DataGridRowContext<TItem>? parent)
    {
        Data = data ?? throw new ArgumentNullException(nameof(data));
        Adding = false;
        Level = level;
        Index = index;
        Parent = parent;
        HasChildren = false;
        Name = $"{parent?.Name ?? "r"}-{Level}.{index}";
    }

    /// <summary>
    /// 
    /// </summary>
    /// <param name="data"></param>
    /// <param name="parent"></param>
    /// <exception cref="ArgumentNullException"></exception>
	internal DataGridRowContext(TItem data, DataGridRowContext<TItem>? parent)
	{
		Data = data ?? throw new ArgumentNullException(nameof(data));
		Adding = true;
		Level = 0;
		Index = 0;
		Parent = parent;
		HasChildren = false;
		Name = string.Empty;
	}


	internal void ResetForm() => OnFormReset?.Invoke();

    internal bool ValidateForm() => OnFormValidate?.Invoke() ?? false;

    internal async Task RefreshStateAsync()
    {
        if (OnRefreshState is not null)
        {
            await OnRefreshState();
        }
    }

    #region Select related operations for rows
    private static void GetSelectedChildrenValues(DataGridRowContext<TItem> context, List<TItem> values)
    {
        if (context.Selected && context.Level > 0)
        {
            values.Add(context.Data);
        }

        if (context.Children?.Count > 0 && context.Expanded)
        {
            context.Children.ForEach(x => GetSelectedChildrenValues(x, values));
        }
    }

	internal List<TItem> GetSelectedValues()
	{
		var values = new List<TItem>();
		GetSelectedChildrenValues(this, values);
		return values;
	}

    internal void SelectParent()
    {
        var selectedCount = 0;
        var indeterminateCount = 0;
        var selected = false;
        var indeterminate = false;

        if (Children?.Count > 0)
        {
            selectedCount = Children.Count(x => x.Selected);
            indeterminateCount = Children.Count(x => x.Indeterminate);
            selected = selectedCount == Children.Count;
            indeterminate = (indeterminateCount > 0 || selectedCount > 0) && !selected;
        }

        Selected = selected;
        Indeterminate = indeterminate;

        Parent?.SelectParent();
    }

    internal void SelectChildren(bool selected)
    {
        Selected = selected;
        Indeterminate = false;
        if (Children?.Count > 0)
        {
            Children.ForEach(x => x.SelectChildren(selected));
        }
    }

    internal void CascadeSelect(bool selected)
	{
		SelectChildren(selected);
        Parent?.SelectParent();
    }

    internal void ToggleSelect() => CascadeSelect(!Selected);

    internal void UpdateSelected(List<TItem> values, IEqualityComparer<TItem>? comparer)
    {
        if (!Selected && values.Contains(Data, comparer))
        {
            CascadeSelect(true);
        }
        if (Children?.Count > 0)
        {
            Children.ForEach(x => x.UpdateSelected(values, comparer));
        }
    }

    internal bool TryGetContext(string? name, out DataGridRowContext<TItem>? context)
    {
        if (string.IsNullOrEmpty(name))
        {
            context = null;
            return false;
        }
        else if (name == Name)
        {
            context = this;
            return true;
        }
        else if (Children?.Count > 0)
        {
            foreach (var child in Children)
            {
                if (child.TryGetContext(name, out var ctx))
                {
                    context = ctx;
                    return true;
                }
            }
        }
        context = this;
        return false;
    }

    internal DataGridRowContext<TItem>? GetFirstSelected()
    {
        if (Selected)
        {
            return this;
        }
        else if (Children?.Count > 0)
        {
            foreach (var child in Children)
            {
                var context = child.GetFirstSelected();
                if (context is not null)
                {
                    return context;
                }
            }
        }
        return null;
    }
    #endregion
}
