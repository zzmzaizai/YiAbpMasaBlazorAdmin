namespace Enjoy.Blazor.Components;

/// <summary>
/// I18n config
/// </summary>
[CascadingTypeParameter(nameof(TItem))]
public class DataGridI18nT<TItem> : DataGridParametersBase<TItem> where TItem : class, new()
{
    public string? Null { get; set; }
    public string? Empty { get; set; }

    public string? LogicalOperatorOr { get; set; }
    public string? LogicalOperatorAnd { get; set; }

    public string? BooleanValueFalse { get; set; }
    public string? BooleanValueTrue { get; set; }

    public string? ComparisonOperatorUnset { get; set; }
    public string? ComparisonOperatorEqual { get; set; }
    public string? ComparisonOperatorNotEqual { get; set; }
    public string? ComparisonOperatorLessThan { get; set; }
    public string? ComparisonOperatorLessThanOrEqual { get; set; }
    public string? ComparisonOperatorGreaterThan { get; set; }
    public string? ComparisonOperatorGreaterThanOrEqual { get; set; }
    public string? ComparisonOperatorIsNull { get; set; }
    public string? ComparisonOperatorIsNotNull { get; set; }
    public string? ComparisonOperatorContains { get; set; }
    public string? ComparisonOperatorNotContains { get; set; }
    public string? ComparisonOperatorIn { get; set; }
    public string? ComparisonOperatorNotIn { get; set; }
    public string? ComparisonOperatorIsEmpty { get; set; }
    public string? ComparisonOperatorIsNotEmpty { get; set; }
    public string? ComparisonOperatorStartsWith { get; set; }
    public string? ComparisonOperatorEndsWith { get; set; }

    public string? Loading { get; set; }
    public string? EmptyContent { get; set; }
    public string? ConfirmTitle { get; set; }
    public string? ConfirmContent { get; set; }

    public string? TopbarGroup { get; set; }
    public string? TopbarSet { get; set; }
    public string? TopbarReorderLimit { get; set; }
    public string? TopbarFilterable { get; set; }

    public string? EditorAdd { get; set; }
    public string? EditorDelete { get; set; }
    public string? EditorEdit { get; set; }
    public string? EditorQuery { get; set; }
    public string? EditorExport { get; set; }
    public string? EditorCancel { get; set; }
    public string? EditorConfirm { get; set; }
    public string? EditorTemplatePrompt { get; set; }
    public string? EditorCallbackPrompt { get; set; }
    public string? EditorSelectPrompt { get; set; }
    public string? EditorDeletePrompt { get; set; }

    public string? OperateTitle { get; set; }
    public string? OperateFilter { get; set; }
    public string? OperateClear { get; set; }
    public string? OperateCancel { get; set; }
    public string? OperateReset { get; set; }
    public string? OperateSave { get; set; }

    public string? FilterApply { get; set; }
    public string? FilterClear { get; set; }
    public string? FilterDynamic { get; set; }

    public string? PagerItemsPerPage { get; set; }
    public string? PagerPageSummary { get; set; }
}


