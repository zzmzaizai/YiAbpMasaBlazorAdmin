namespace Enjoy.Blazor.Components;

internal class DataGridTogglerColumn<TItem> : DataGridColumn<TItem>
{
	public DataGridTogglerColumn(IDataGrid<TItem> component) : base()
	{
		DataGrid = component;
		_width = 36;
		_align = DataTableHeaderAlign.Center;
		_fixed = true;
		_tail = false;

		OnInitialized();
	}

	public override ColumnType GetCategory() => ColumnType.Toggle;

	protected override RenderFragment RenderBodyCellContent(DataGridRow<TItem> row) => new(builder =>
	{
		if (row.RenderArgs?.Expandable == true && !row.Context.Adding)
		{
			builder
				.OpenRazorComponent<MButton>()
				.SetComponentParameter(nameof(MButton.Small), true)
				.SetComponentParameter(nameof(MButton.Icon), true)
				.SetComponentParameter(nameof(MButton.OnClickStopPropagation), true)
				.SetComponentParameter(nameof(MButton.OnClick), row.OnRowDetailExpand)
				.SetComponentFragment(nameof(MButton.ChildContent), icon => icon
					.OpenRazorComponent<MIcon>()
					.SetComponentFragment(nameof(MIcon.ChildContent), row.Context.Opened ? "mdi-menu-down" : "mdi-menu-right")
					.CloseRazorComponent())
				.CloseComponent();
		}
	});
}
