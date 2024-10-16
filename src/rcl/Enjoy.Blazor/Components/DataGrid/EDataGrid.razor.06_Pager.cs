namespace Enjoy.Blazor.Components;

public partial class EDataGrid<TItem>
{
    private void CalculatePager()
    {
        if (Pageable)
        {
            var pageSize = PageSize > 0 ? PageSize : 10;
            NumberOfPages = (int)Math.Ceiling(TotalRecordCount * 1.0 / pageSize);

            if (NumberOfPages < 1)
                NumberOfPages = 1;
        }
    }

    internal string GetPagingSummary()
    {
		static int GetVisibleCount(DataGridRowContext<TItem> context)
        {
            var count = 0;
            if (context.Expanded && context.Children?.Count > 0)
            {
                count += context.Children.Count;
                foreach (var child in context.Children)
                {
                    count += GetVisibleCount(child);
                }
            }
            return count;
        }

        try
        {
            var count = GetVisibleCount(RootDataContext);
            var format = I18nT(EnjoyI18nKey.DataGrid_Pager_PageSummary);
            return string.Format(format, Skip + 1, Skip + count, TotalRecordCount);
        }
        catch
        {
            return "format error";
        }
    }

	public async Task ChangPageSize((int Item, bool Selected) value)
	{
		PageSize = value.Item;
		CalculatePager();
		await GoToPage(0, true);
	}

	public async Task ChangPageSize(int ItemsPerPage)
    {
        PageSize = ItemsPerPage;
        CalculatePager();
        await GoToPage(0, true);
    }

    public async Task GoToPage(int page, bool forceReload = false)
    {
        if (page < 0)
        {
            return;
        }

        if (page > (NumberOfPages - 1))
        {
            return;
        }

        if (PageIndex != page || forceReload)
        {
            PageIndex = page;
            Skip = page * PageSize;

            await RefreshAsync(false);
        }
    }

    public async Task FirstPage(bool forceReload = false)
    {
        //if (_Skip <= 0)
        //    return;

        if (PageIndex != 0 || forceReload)
        {
            PageIndex = 0;
            Skip = 0;

            await RefreshAsync(false);
        }
    }

    public async Task PrevPage(bool forceReload = false)
    {
        //if (_Skip <= 0)
        //    return;

        var newPage = PageIndex > 0 ? PageIndex - 1 : 0;
        var newSkip = PageSize * newPage;
        if (newSkip != Skip || forceReload)
        {
            PageIndex = newPage;
            Skip = newSkip;

            await RefreshAsync(false);
        }
    }

    public async Task NextPage(bool forceReload = false)
    {
        //if (_CurrentPage == _NumberOfPages - 1)
        //    return;

        var newPage = PageIndex < (NumberOfPages - 1) ? PageIndex + 1 : NumberOfPages - 1;
        var newSkip = PageSize * newPage;
        if (newSkip != Skip || forceReload)
        {
            PageIndex = newPage;
            Skip = newSkip;

            await RefreshAsync(false);
        }
    }

    public async Task LastPage(bool forceReload = false)
    {
        //if (_CurrentPage == _NumberOfPages - 1)
        //    return;

        var newPage = NumberOfPages - 1;
        var newSkip = PageSize * newPage;
        if (newSkip != Skip || forceReload)
        {
            PageIndex = newPage;
            Skip = newSkip;

            await RefreshAsync(false);
        }
    }
}
