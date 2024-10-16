namespace Enjoy.Blazor.Components;

[ParametersSettable]
public sealed partial class DataGridNestedColumn<TItem, TType> : DataGridBoundColumn<TItem, TType>
{
	/// <summary>
	/// 获取/设置 展开时是否支持选中，默认为 false。
	/// </summary>
	[Parameter]
	public bool Selectable
	{
		get => _treeSelectable;
		set => _treeSelectable = value;
	}

	public override ColumnType GetCategory() => ColumnType.Tree;

	public DataGridNestedColumn() : base()
	{
		_align = DataTableHeaderAlign.Start;
	}

	protected override RenderFragment RenderBodyCellContent(DataGridRow<TItem> row)
	{
		if (!DataGrid.IsTreeTable)
			base.RenderBodyCellContent(row);

		return new(builder =>
		{
			var buttonStyle = new StringBuilder()
				.AddStyle("visibility:hidden", !row.Context.HasChildren)
				.AddStyle($"margin-left: {row.Context.Level - 1}rem", row.Context.Level > 1)
				.ToString();

			builder
				.OpenRazorComponent<MButton>()
				.SetComponentParameter(nameof(MButton.Style), buttonStyle)
				.SetComponentParameter(nameof(MButton.Small), true)
				.SetComponentParameter(nameof(MButton.Icon), true)
				.SetComponentParameter(nameof(MButton.OnClickStopPropagation), true)
				.SetComponentParameter(nameof(MButton.Loading), row.Context.Locking)
				.SetComponentParameter(nameof(MButton.OnClick), row.OnRowChildExpand)
				.SetComponentFragment(nameof(MButton.ChildContent), icon => icon
					.OpenRazorComponent<MIcon>()
					.SetComponentFragment(nameof(MIcon.ChildContent), row.Context.Expanded ? "mdi-menu-down" : "mdi-menu-right")
					.CloseRazorComponent())
				.CloseComponent();

			if (GetTreeSelectable())
			{
				builder
					.OpenHtmlElement("e-dgcheckbox")
					.SetAttribute("data-tbl-id", DataGrid.Id)
					.SetAttribute("data-col-id", Id)
					.SetAttribute("data-effect", "selectrow")
					.CloseElement();
			}

			builder
				.OpenHtmlElement("span")
				.SetAttribute("class", GetTextTruncate() ? "text-truncate" : "text-break")
				.SetContent(GetStringValue(row.Context.Data))
				.CloseElement();
		});
	}
}
