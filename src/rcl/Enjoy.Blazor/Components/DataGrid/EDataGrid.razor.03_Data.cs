using System.Text.Json;

namespace Enjoy.Blazor.Components;

public partial class EDataGrid<TItem>
{
	/// <summary>
	/// 初始化数据节点
	/// </summary>
	/// <param name="context"></param>
	private void InitDataTreeNode(DataGridRowContext<TItem> context)
	{
		if (ChildrenConverter is not null)
		{
			var items = ChildrenConverter(context.Data);
			if (items?.Count > 0)
			{
				context.Children = [];
				var index = 0;
				foreach (var item in items)
				{
					var node = new DataGridRowContext<TItem>(item, context.Level + 1, index, context)
					{
						// When the parent node is selected, the child node is also selected
						Selected = context.Selected || _value?.Contains(item, _comparer) == true
					};

					context.HasChildren = true;
					context.Children.Add(node);
					context.Loaded = true;

					InitDataTreeNode(node);
					index++;
				}
			}
		}
		else if (HasChildrenGetter is not null)
		{
			context.HasChildren = HasChildrenGetter(context.Data);
		}
	}

	/// <summary>
	/// 
	/// </summary>
	/// <param name="items"></param>
	internal void UpdateDataContext(IEnumerable<TItem>? items)
	{
		_groupedView = null;
		if (items is null)
		{
			RootDataContext.Selected = false;
			RootDataContext.Indeterminate = false;
			if (RootDataContext.Children is not null)
			{
				RootDataContext.Children.Clear();
				RootDataContext.Children = null;
			}
		}
		else
		{
			if (RootDataContext.Children is not null)
			{
				RootDataContext.Children.Clear();
			}
			else
			{
				RootDataContext.Children = new List<DataGridRowContext<TItem>>(100);
			}

			var index = 0;
			foreach (var item in items)
			{
				var node = new DataGridRowContext<TItem>(item, 1, index, RootDataContext)
				{
					// Need to determine the selected status of data items based on the current bound value
					Selected = _value?.Contains(item, _comparer) == true
				};

				InitDataTreeNode(node);

				RootDataContext.Children.Add(node);
				index++;
			}
		}
	}

	internal async Task ReloadAsync(bool resetToFirstPage)
    {
		if (_parameterDataChanged)
		{
			_parameterDataChanged = false;
		}

		if (_parameterValueChanged)
		{
			_parameterValueChanged = false;
		}

		if (OnLoadData is null)
		{
			if (_data is not null)
			{
				// Local data processing.
				var args = BuildQueryDataArgs();
				var query = QueryUtility.FilterBy(_data.AsQueryable(), args);
				query = QueryUtility.OrderBy(query, args.Orders);

				var count = query.Count();
				var skip = resetToFirstPage ? 0 : Skip;
				var currentPage = resetToFirstPage ? 0 : PageIndex;

				if (Pageable)
				{
					if (skip >= TotalRecordCount && TotalRecordCount > PageSize)
					{
						skip = TotalRecordCount - PageSize;
					}

					if (TotalRecordCount <= PageSize)
					{
						skip = 0;
						currentPage = 0;
					}

					query = query.Skip(skip).Take(PageSize);
				}
				var data = query.ToList();

				TotalRecordCount = count;
				PageIndex = currentPage;
				Skip = skip;
				UpdateDataContext(data);
			}
		}
		else
		{
			// Obtain remote data.
			var skip = resetToFirstPage ? 0 : Skip;
			var currentPage = resetToFirstPage ? 0 : PageIndex;
			var args = BuildQueryDataArgs();
			var result = await OnLoadData(args);

			Console.WriteLine("---------------------------------------");
			Console.WriteLine("ProcessDataAsync:");
			Console.WriteLine(JsonSerializer.Serialize(args));
			Console.WriteLine("---------------------------------------");

			TotalRecordCount = result.TotalCount;
			PageIndex = currentPage;
			Skip = skip;

			_data = result.Items;
			UpdateDataContext(result.Items);
		}

		CalculatePager();
    }

    public async Task RefreshAsync(bool resetToFirstPage)
    {
        await _mask.ShowAsync();
        await ReloadAsync(resetToFirstPage);
		await _body.ClearAdderItemsAsync();
		await _body.RefreshStateAsync();
        await _mask.CloseAsync();
    }

	/// <summary>
	/// 
	/// </summary>
	/// <param name="items"></param>
	/// <returns></returns>
	internal async Task InlineAddCallback(ICollection<TItem> items)
	{
		if (OnSaveAsync is null)
		{
			await Popup.ConfirmAsync(
				 I18n.T(EnjoyI18nKey.DataGrid_Confirm_Title),
				 I18n.T(EnjoyI18nKey.DataGrid_Editor_CallbackPrompt, true, null, nameof(OnSaveAsync)),
				 AlertTypes.Warning);
		}
		else if (items.Count == 0)
		{
			await Popup.ConfirmAsync(
				I18n.T(EnjoyI18nKey.DataGrid_Confirm_Title),
				I18n.T(EnjoyI18nKey.DataGrid_Editor_SelectPrompt),
				AlertTypes.Warning);
		}
		else
		{
			try
			{
				if (await OnSaveAsync(items, true))
				{
					await RefreshAsync(false);
				}
			}
			catch (Exception ex)
			{
				await Popup.ConfirmAsync(I18n.T(EnjoyI18nKey.DataGrid_Confirm_Title), ex.Message, AlertTypes.Error);
			}
		}
	}

	/// <summary>
	/// When expanding the tree, load child nodes
	/// </summary>
	/// <param name="context"></param>
	/// <returns></returns>
	async Task IDataGrid<TItem>.LoadChildren(DataGridRowContext<TItem> context)
	{
		if (context.Loaded)
		{
			if (context.Children?.Count > 0)
			{
				foreach (var item in context.Children)
				{
					item.Selected = context.Selected;
					item.Indeterminate = false;
				}
			}
		}
		else if (OnLoadChildData is not null)
		{
			try
			{
				var items = await OnLoadChildData(context.Data);
				if (items is null)
				{
					context.Selected = false;
					context.Indeterminate = false;
					if (context.Children is not null)
					{
						context.Children.Clear();
						context.Children = null;
					}
				}
				else
				{
					if (context.Children is not null)
					{
						context.Children.Clear();
					}
					else
					{
						context.Children = [];
					}

					var index = 0;
					foreach (var item in items)
					{
						var node = new DataGridRowContext<TItem>(item, context.Level + 1, index, context)
						{
							HasChildren = HasChildrenGetter?.Invoke(item) ?? false,
							// When the parent node is selected, the child node is also selected
							Selected = context.Selected
						};
						context.Children.Add(node);
						index++;
					}
				}
			}
			finally
			{
				context.Loaded = true;
			}
		}
	}
}
