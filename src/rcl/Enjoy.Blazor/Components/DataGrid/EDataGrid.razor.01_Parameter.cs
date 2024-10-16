using System.ComponentModel;
using System.Reflection.Metadata;

namespace Enjoy.Blazor.Components;

public partial class EDataGrid<TItem>
{
    [CascadingParameter(Name = "IsDark")]
    private bool CascadingIsDark { get; set; }

	/// <summary>
	/// Optional CSS class names. If given, these will be included in the class attribute of the component.
	/// </summary>
	[Parameter]
	[Description("Optional CSS class names. If given, these will be included in the class attribute of the component.")]
	public string? Class { get; set; }

	/// <summary>
	/// Optional in-line styles. If given, these will be included in the style attribute of the component.
	/// </summary>
	[Parameter]
	[Description("Optional in-line styles. If given, these will be included in the style attribute of the component.")]
	public string? Style { get; set; }

	/// <summary>
	/// Indicate whether it is in dark mode.
	/// </summary>
	[Parameter]
    [Description("Indicate whether it is in dark mode.")]
    public bool Dark { get; set; }

	/// <summary>
	/// Indicate whether it is in bright mode.
	/// </summary>
	[Parameter]
    [Description("Indicate whether it is in bright mode.")]
    public bool Light { get; set; }

	/// <summary>
	/// Indicate whether the display is compact or not.
	/// </summary>
	[Parameter]
    [Description("Indicate whether the display is compact or not.")]
    public bool Dense { get; set; }

	/// <summary>
	/// Indicate whether the current display is in card view (usually used on mobile devices).
	/// </summary>
	[Parameter]
	[Description("Indicate whether the current display is in card view (usually used on mobile devices).")]
	public bool CardView { get; set; }

	/// <summary>
	/// Indicate whether the data row is selected multiple times, default to true, 
	/// and force multiple choices when using TreeTable.
	/// </summary>
	[Parameter]
	[Description("Indicate whether the data row is selected multiple times, default to true, and force multiple choices when using TreeTable.")]
	public bool Multiple { get; set; } = true;

	/// <summary>
	/// Indicate whether to select a row by clicking on the data cell within the row.
	/// </summary>
	[Parameter]
	[Description("Indicate whether to select a row by clicking on the data cell within the row.")]
	public bool ClickToSelect { get; set; }

	/// <summary>
	/// Used to set the width for switching between mobile views, default is 540px.
	/// </summary>
	[Parameter]
	[Description("Used to set the width for switching between mobile views, default is 540px.")]
	public int BreakWidth { get; set; } = 540;

	/// <summary>
	/// Indicates whether multi column sorting is supported.
	/// </summary>
	[Parameter]
	[Description("Indicates whether multi column sorting is supported.")]
	public bool MultiSort { get; set; }

	/// <summary>
	/// Title
	/// </summary>
	[Parameter]
	[Description("Title")]
	public string? Title { get; set; }

	/// <summary>
	/// Set default column width Pixels (px), default 100px.
	/// </summary>
	[Parameter]
	[Description("Set default column width Pixels (px), default 100px.")]
	public int ColumnWidth { get; set; } = 100;

	/// <summary>
	/// Get or set the data source for the <see cref="MTable{TItem}"/>.
	/// </summary>
	[Parameter]
	[Description("Get or set the data source for the table.")]
	[SuppressMessage("Usage", "BL0007:Component parameters should be auto properties", Justification = "<挂起>")]
	public IEnumerable<TItem>? Data
	{
		get => _data;
		set
		{
			if (_data != value)
			{
				_data = value;
				_parameterDataChanged = true;
			}
		}
	}

	/// <summary>
	/// The method for obtaining/setting whether the comparison data is the same is null by default.
	/// When binding selected data items, a comparison function is required to compare two TItem objects.
	/// You can also specify the <see cref="KeyProperty"/> parameter to identify the unique features of <see cref="TItem"/> objects and compare them.
	/// If neither <see cref="EqualyComparer"/> nor <see cref="KeyProperty"/> parameters are set, the component will detect whether the <see cref="TItem"/> object has an Id property or a Key property on the property, and then generate a comparison function based on this.
	/// </summary>
	[Description("The method for obtaining/setting whether the comparison data is the same is null by default.")]
	[Parameter]
	public Func<TItem, TItem, bool>? EqualityComparer { get; set; }

	/// <summary>
	/// Get/set the name of the attribute that represents the unique representation of the current <see cref="TItem"/>.
	/// </summary>
	[Description("The method for obtaining/setting whether the comparison data is the same is null by default.")]
	[Parameter]
	public string? KeyProperty { get; set; }

	/// <summary>
	/// Retrieve or set the currently selected data item.
	/// </summary>
	[Description("Retrieve or set the currently selected data item.")]
	[Parameter]
	[SuppressMessage("Usage", "BL0007:Component parameters should be auto properties", Justification = "<挂起>")]
	public List<TItem>? Value
	{
		get => _value?.ToList();
		set
		{
			_value = value;
			_parameterValueChanged = true;
		}
	}

	/// <summary>
	/// Retrieve or set the callback for changes in the selected data item.
	/// </summary>
	[Description("Retrieve or set the callback for changes in the selected data item.")]
	[Parameter]
	public EventCallback<List<TItem>?> ValueChanged { get; set; }

	/// <summary>
	/// Gets or sets the child components of this instance. For example, you may define columns by adding
	/// components derived from the <see cref="ColumnBase{TItem}"/> base class.
	/// </summary>
	[Description("Gets or sets the child components of this instance. For example, you may define columns by adding components derived from the TItem base class.")]
	[Parameter]
	public RenderFragment? ChildContent { get; set; }

	/// <summary>
	/// If true, the grid will be rendered with virtualization. This is normally used in conjunction with
	/// scrolling and causes the grid to fetch and render only the data around the current scroll viewport.
	/// This can greatly improve the performance when scrolling through large data sets.
	///
	/// Generally it's preferable not to use <see cref="Virtualize"/> if the amount of data being rendered
	/// is small or if you are using pagination.
	/// </summary>
	[Parameter]
	public bool Virtualize { get; set; }

	/// <summary>
	/// 
	/// </summary>
	[Parameter]
	public bool HideTopbar { get; set; }
}
