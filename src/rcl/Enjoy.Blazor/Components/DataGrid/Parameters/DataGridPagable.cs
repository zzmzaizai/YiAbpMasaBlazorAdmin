using System.ComponentModel;

namespace Enjoy.Blazor.Components;

[ParametersSettable]
[CascadingTypeParameter(nameof(TItem))]
public partial class DataGridPagable<TItem> : DataGridParametersBase<TItem> where TItem : class, new()
{
	/// <summary>
	/// Get or set the number of records displayed per page, valid when paginated, with a default of 10 records.
	/// </summary>
	[Parameter]
	[Description("Get or set the number of records displayed per page, valid when paginated, with a default of 10 records.")]
	public int ItemsPerPage { get; set; } = 10;

	/// <summary>
	/// Get or set the number of clickable page numbers, valid for pagination, with a default of 5.
	/// </summary>
	[Parameter]
	[Description("Get or set the number of clickable page numbers, valid for pagination, with a default of 5.")]
	public int PaginationLength { get; set; } = 5;

	/// <summary>
	/// Get or set the option to display the number of records per page, valid when paginated, default to 10, 20, 30, 50.
	/// </summary>
	[Parameter]
	[Description("Get or set the option to display the number of records per page, valid when paginated, default to 10, 20, 30, 50.")]
	public IList<int> ItemsPerPageOptions { get; set; } = [10, 20, 30, 50];

	protected override void OnInitialized()
	{
		if (DataGrid is not null)
		{
			DataGrid.Pageable = true;
			DataGrid.PaginationLength = PaginationLength;
			DataGrid.ItemsPerPageOptions = ItemsPerPageOptions;
			DataGrid.PageSize = Math.Max(10, ItemsPerPage);
		}
	}

}
