using System.ComponentModel;

namespace Enjoy.Blazor.Components;

[ParametersSettable]
[CascadingTypeParameter(nameof(TItem))]
public partial class DataGridOptions<TItem> : DataGridParametersBase<TItem> where TItem : class, new()
{
	/// <summary>
	/// Regional display of localizable data (numbers, dates)
	/// </summary>
	[Parameter]
	[Description("Regional display of localizable data (numbers, dates)")]
	public CultureInfo Culture { get; set; } = CultureInfo.CurrentCulture;

	/// <summary>
	/// BCP 47 language tags are used to display regionality of localizable data (numbers, dates).
	/// </summary>
	[Parameter]
	[Description("BCP 47 language tags are used to display regionality of localizable data (numbers, dates).")]
	public string? Locate { get; set; }

	/// <summary>
	/// The default date format is yyyy MM dd.
	/// </summary>
	[Parameter]
	[Description("The default date format is yyyy MM dd.")]
	public string DateFormat { get; set; } = "yyyy-MM-dd";

	/// <summary>
	/// The default time format is HH: mm: ss.
	/// </summary>
	[Parameter]
	[Description("The default time format is HH: mm: ss.")]
	public string TimeFormat { get; set; } = "HH:mm:ss";

	/// <summary>
	/// The default logical operator is OR.
	/// </summary>
	[Parameter]
	[Description("Get or set the default logical operator,default to OR.")]
	public LogicalOperator Logical { get; set; } = LogicalOperator.Or;

	/// <summary>
	/// Get or set the pop-up window width, default to 480px.
	/// </summary>
	[Parameter]
	[Description("Get or set the pop-up window width, default to 480px.")]
	public int PopupDialogWidth { get; set; } = 480;

	[Parameter]
	public string? HeadCssClass { get; set; }

	[Parameter]
	public string? BodyCssClass { get; set; }

	[Parameter]
	public string? FooterCssClass { get; set; }

	[Parameter]
	public bool ExpandCustomFilter { get; set; }

	[Parameter]
	public Action<DataGridI18nProps>? I18nT { get; set; }

	protected override void OnInitialized()
	{
		if (DataGrid is not null)
		{
			DataGrid.Culture = Culture;
			DataGrid.Locate = Locate;
			DataGrid.DateFormat = DateFormat;
			DataGrid.TimeFormat = TimeFormat;
			DataGrid.RootFilterCondition.Logical = Logical;
			DataGrid.Logical = Logical;
			DataGrid.PopupDialogWidth = PopupDialogWidth;
			DataGrid.HeadCssClass = HeadCssClass;
			DataGrid.BodyCssClass = BodyCssClass;
			DataGrid.FooterCssClass = FooterCssClass;
			DataGrid.ExpandCustomFilter = ExpandCustomFilter;
			I18nT?.Invoke(DataGrid.I18nProps);
		}
	}
}
