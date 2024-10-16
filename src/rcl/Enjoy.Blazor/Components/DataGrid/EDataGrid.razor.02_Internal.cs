namespace Enjoy.Blazor.Components;

public partial class EDataGrid<TItem>
{
	internal readonly DataGridI18nProps I18nProps;
	internal readonly FilterCondition RootFilterCondition;
	internal readonly DataGridRowContext<TItem> RootDataContext;


	private IEnumerable<GroupResult>? _groupedView;
	internal IEnumerable<GroupResult> GroupedView
	{
		get
		{
			if (_groupedView is null)
			{
				if (RootDataContext.Children is null || RootDataContext.Children.Count == 0)
					return [];

				var view = RootDataContext.Children.AsQueryable();
				var keys = GroupingColumns.Select(c => $"it.Data.{c.GetPropertyName()}").ToArray();
				_groupedView = view.GroupByMany(keys).ToList();
			}
			return _groupedView;
		}
	}

	public int Skip { get; private set; }

	internal int PageSize { get; set; }

	internal int PageIndex { get; private set; }

	internal int NumberOfPages { get; private set; }

	internal int TotalRecordCount { get; private set; }

	public CultureInfo Culture { get; internal set; } = CultureInfo.CurrentCulture;

	public string? Locate { get; internal set; }

	public string DateFormat { get; internal set; } = "yyyy-MM-dd";

	public string TimeFormat { get; internal set; } = "HH:mm:ss";

	public LogicalOperator Logical { get; internal set; } = LogicalOperator.Or;

	public bool IsTreeTable { get; internal set; }

	internal string? FilterKeywords { get; set; }

	internal Func<TItem, ICollection<TItem>?>? ChildrenGetter { get; set; }

	internal Func<TItem, bool>? HasChildrenGetter { get; set; }

	internal Func<TItem, Task<ICollection<TItem>>>? OnLoadChildData { get; set; }

	internal Func<TItem, ICollection<TItem>?>? ChildrenConverter { get; set; }

	public RenderFragment<TItem>? ExpandTemplate { get; internal set; }

	internal RenderFragment<IEditor<TItem>>? EditTemplate { get; set; }

	internal RenderFragment<ICustomFilter<TItem>>? FilterTemplate { get; set; }

	internal RenderFragment RenderCustomFilter => new(builder =>
	{
		builder
			.OpenRazorComponent<Defer>()
			.SetComponentParameter(nameof(Defer.ChildContent), FilterTemplate?.Invoke(this))
			.SetComponentCapture(x => _customFilterForm = (Defer)x)
			.CloseComponent();
	});

	internal RenderFragment? EmptyTemplate { get; set; }

	internal RenderFragment? Actions { get; set; }

	internal Func<QueryDataArgs, Task<QueryDataResult<TItem>>>? OnLoadData { get; set; }

	internal Func<IEnumerable<TItem>, bool, Task<bool>>? OnSaveAsync { get; set; }

	internal Func<IEnumerable<TItem>, Task<bool>>? OnDeleteAsync { get; set; }

	internal Func<QueryDataArgs, Task>? OnExportAsync { get; set; }

	internal Func<string, bool>? OnAuthorize { get; set; }

	internal string? HeadCssClass { get; set; }

	internal string? BodyCssClass { get; set; }

	internal string? FooterCssClass { get; set; }

	internal bool ExpandCustomFilter { get; set; }

	internal int PopupDialogWidth { get; set; } = 480;

	internal bool Pageable { get; set; }

	internal int PaginationLength { get; set; } = 5;

	internal IList<int> ItemsPerPageOptions { get; set; } = [10, 20, 30, 50];

	internal Action? OnFirstRenderComplete { get; set; }

	public Action<DataGridRowRenderEventArgs<TItem>>? OnBeforeRowRender { get; internal set; }

	internal Func<DataGridRowMouseEventArgs<TItem>, Task>? OnRowClick { get; set; }

	internal Func<DataGridRowMouseEventArgs<TItem>, Task>? OnRowDoubleClick { get; set; }

	internal Func<DataGridColumnReorderedEventArgs, Task>? OnColumnReordered { get; set; }

	internal Func<DataGridColumnResizedEventArgs, Task>? OnColumnResized { get; set; }
}
