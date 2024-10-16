using Enjoy.Blazor.Extensions;

namespace Enjoy.Blazor.Components;

public partial class EDataGrid<TItem>
{
    internal Task ShowDynamicFilterDialog() => Popup.DialogAsync(720, (IPopupHandle handle) => builder =>
    {
        builder
            .OpenRazorComponent<DataGridDynamicFilterDialog<TItem>>()
            .SetComponentParameter(nameof(DataGridDynamicFilterDialog<TItem>.DataGrid), this)
            .SetComponentParameter(nameof(DataGridDynamicFilterDialog<TItem>.Handle), handle)
            .CloseComponent();
    }, false,$"{Id}-dynamicFilterDialog");

    internal Task ShowColumnSettingDialog() => Popup.DialogAsync(720, (IPopupHandle handle) => builder =>
    {
        builder
            .OpenRazorComponent<DataGridColumnSettingDialog<TItem>>()
            .SetComponentParameter(nameof(DataGridColumnSettingDialog<TItem>.DataGrid), this)
            .SetComponentParameter(nameof(DataGridColumnSettingDialog<TItem>.Handle), handle)
            .CloseComponent();
    }, false, $"{Id}-columnSettingDialog");

    internal void ResetColumnSetting()
    {
        foreach (var column in AllColumns)
        {
            column.RefreshStateCache();
        }
    }

	internal async Task ApplyColumnSetting()
	{
		await _mask.ShowAsync();

		foreach (var column in AllColumns)
		{
			var category = column.GetCategory();
			if (category == ColumnType.Data || category == ColumnType.Tree)
			{
				column.SetVisible(column.StateCache.Visible);
				column.SetSortable(column.StateCache.Sortable);
				column.SetReorderable(column.StateCache.Reorderable);
				column.SetResizable(column.StateCache.Resizable);
				column.SetGroupable(column.StateCache.Groupable);
				column.SetFrozrn(column.StateCache.Frozen);
			}
		}

		BuildColumns();

		await _body.RefreshStateAsync();
		await _mask.CloseAsync();
	}

	internal async Task AddGroup(DataGridColumn<TItem> column)
    {
        if (!GroupingColumns.Contains(column))
        {
            await _mask.ShowAsync();
            column.SetVisible(false);
            GroupingColumns.Add(column);
            _groupedView = null;

            column.IsGrouping = true;
            var _= new DataGridGrouppingColumn<TItem>(this, column.Id);

			BuildColumns();

			await _body.RefreshStateAsync();
            await _mask.CloseAsync();
        }
    }

    internal async Task RemoveGroup(DataGridColumn<TItem> column)
    {
        if (!GroupingColumns.Contains(column))
        {
            return;
        }
        await _mask.ShowAsync();

        column.IsGrouping = false;
        column.SetVisible(true);
        GroupingColumns.Remove(column);
        _groupedView = null;

        OrphanColumns.RemoveAll(col => col.GroupingColumnId == column.Id);
        AllColumns.RemoveAll(col => col.GroupingColumnId == column.Id);

        BuildColumns();

        await _body.RefreshStateAsync();
        await _mask.CloseAsync();
    }

    public async Task ApplyGroup(string keyOrProperty)
    {
        if (string.IsNullOrEmpty(keyOrProperty))
        {
            return;
        }

        var columns = OrphanColumns.Where(c => c.GetGroupable());
        var column = columns.FirstOrDefault(c => c.GetKey() == keyOrProperty)
            ?? columns.FirstOrDefault(c => c.GetPropertyName() == keyOrProperty);

        if (column is not null)
        {
            await AddGroup(column);
        }
    }
}
