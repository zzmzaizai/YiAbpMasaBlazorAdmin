namespace Enjoy.Blazor.Components;

/// <summary>
/// 选择列组件，必须放置在 <see cref="EDataGrid{TItem}" />组件Column 模板中
/// </summary>
/// <typeparam name="TItem">数据对象类型</typeparam>
[ParametersSettable]
public partial class DataGridSelectionColumn<TItem> : DataGridColumn<TItem>
{
    /// <summary>
    /// 获取/设置 当前列列宽 Pixels(px)。
    /// </summary>
    [Parameter]
    public int? Width
    {
        get => _width;
        set => _width = value;
    }

    public DataGridSelectionColumn() : base()
    {
        _align = DataTableHeaderAlign.Center;
        _headerAlign = DataTableHeaderAlign.Center;
        _fixed = true;
        _tail = false;
    }

    public override ColumnType GetCategory() => ColumnType.Select;

    protected override RenderFragment RenderBodyCellContent(DataGridRow<TItem> row) => new(builder =>
    {
        if (row.Context.Adding)
        {
            builder
               .OpenRazorComponent<MSimpleCheckbox>()
               .SetComponentParameter(nameof(MSimpleCheckbox.Ripple), false)
               .SetComponentParameter(nameof(MSimpleCheckbox.Indeterminate), false)
               .SetComponentParameter(nameof(MSimpleCheckbox.Value), row.Context.Selected)
               .SetComponentParameter(nameof(MSimpleCheckbox.ValueChanged), EventCallback.Factory.Create<bool>(row, row.Context.CascadeSelect))
               .CloseComponent();
        }
        else
        {
            builder
               .OpenHtmlElement("e-dgcheckbox")
               .SetAttribute("data-tbl-id", DataGrid.Id)
               .SetAttribute("data-col-id", Id)
               .SetAttribute("data-effect", "selectrow")
               .CloseElement();
        }
    });
}
