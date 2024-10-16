namespace Enjoy.Blazor.Components;

/// <summary>
/// 数据列组件，必须放置在 <see cref="EDataGrid{TItem}" />组件Column 模板中
/// </summary>
/// <typeparam name="TItem">数据对象类型</typeparam>
[ParametersSettable]
public partial class DataGridPropertyColumn<TItem> : DataGridValueColumn<TItem>
{
	private Func<TItem, object?>? _valueGetter;
	private Action<TItem, object?>? _valueSetter;

	/// <summary>
	/// 获取/设置 内容模板，Context为 <see cref="{TItem}"/>
	/// </summary>
	[Parameter]
	public RenderFragment<DataGridColumnContext<TItem, object?>>? Template { get; set; }

	/// <summary>
	/// 获取/设置 编辑模板，Context为 <see cref="{TItem}"/>
	/// </summary>
	[Parameter]
	public RenderFragment<DataGridColumnEditContext<TItem, object?>>? EditTemplate { get; set; }

	/// <summary>
	/// 获得/设置 列格式化回调委托
	/// </summary>
	[Parameter]
	public Func<object?, string>? Formatter { get; set; }

	protected override void OnInitialized()
	{
		if (string.IsNullOrEmpty(_propertyName))
		{
			throw new ArgumentNullException(nameof(_propertyName));
		}

		_valueGetter = PropertyAccess.Getter<TItem, object?>(_propertyName);
		_valueSetter = PropertyAccess.Setter<TItem, object?>(_propertyName);

		base.OnInitialized();
	}

	public override string? GetStringValue(TItem data)
	{
		var value = _valueGetter!(data);
		if (Formatter is not null)
		{
			return Formatter(value);
		}
		else if (!string.IsNullOrEmpty(_formatString))
		{
			return string.Format(_formatString, value, GetCultureInfo());
		}
		else
		{
			return Convert.ToString(value, GetCultureInfo());
		}
	}

	protected override RenderFragment RenderBodyCellContent(DataGridRow<TItem> row) => new(builder =>
	{
		if ((row.Context.Editing || row.Context.Adding) && EditTemplate is not null)
		{
			if (row.Context.Editing)
			{
				builder.SetContent(EditTemplate(new(false, row.Context.EditData!, _valueGetter!, _valueSetter!)));
			}
			else if (row.Context.Adding)
			{
				builder.SetContent(EditTemplate(new(true, row.Context.Data, _valueGetter!, _valueSetter!)));
			}
		}
		else if (Template is not null)
		{
			builder.SetContent(Template(new(row.Context.Data, _valueGetter!(row.Context.Data))));
		}
		else
		{
			builder
				.OpenHtmlElement("span")
				.SetAttribute("class", GetTextTruncate() ? "text-truncate" : "text-break")
				.SetContent(GetStringValue(row.Context.Data))
				.CloseElement();
		}
	});
}
