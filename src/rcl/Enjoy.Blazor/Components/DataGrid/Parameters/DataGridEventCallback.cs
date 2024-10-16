namespace Enjoy.Blazor.Components;

[ParametersSettable]
[CascadingTypeParameter(nameof(TItem))]
public partial class DataGridEventCallback<TItem> : DataGridParametersBase<TItem> where TItem : class, new()
{
	/// <summary>
	/// Get or set row click callback.
	/// </summary>
	[Parameter]
	public Func<DataGridRowMouseEventArgs<TItem>, Task>? OnRowClick { get; set; }

	/// <summary>
	/// Get or set a double-click callback for rows.
	/// </summary>
	[Parameter]
	public Func<DataGridRowMouseEventArgs<TItem>, Task>? OnRowDoubleClick { get; set; }

	/// <summary>
	/// Get or set drag and drop adjustment column order callback.
	/// </summary>
	[Parameter]
	public Func<DataGridColumnReorderedEventArgs, Task>? OnColumnReordered { get; set; }

	/// <summary>
	/// Get or set drag and drop adjustment column width callback.
	/// </summary>
	[Parameter]
	public Func<DataGridColumnResizedEventArgs, Task>? OnColumnResized { get; set; }

	protected override void OnInitialized()
	{
		if (DataGrid is not null)
		{
			DataGrid.OnRowClick = OnRowClick;
			DataGrid.OnRowDoubleClick = OnRowDoubleClick;
			DataGrid.OnColumnReordered = OnColumnReordered;
			DataGrid.OnColumnResized = OnColumnResized;
		}
	}
}
