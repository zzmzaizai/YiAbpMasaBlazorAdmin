namespace Enjoy.Blazor.Components.DataGrid.Internal;

public class DataGridFilterCondition(IDataGridColumn column) : FilterCondition
{
    private object? _value;
    private ComparisonOperator _comparison = ComparisonOperator.Unset;

    internal IDataGridColumn Column { get; private set; } = column;

    public override string? Key => Column.GetPropertyName();

    public override ComparisonOperator Comparison
    {
        get => _comparison;
        set
        {
            if (value == ComparisonOperator.IsEmpty || value == ComparisonOperator.IsNotEmpty)
            {
                _value = string.Empty;
            }
            else if (value == ComparisonOperator.IsNull || value == ComparisonOperator.IsNotNull)
            {
                _value = null;
            }

            _comparison = value;
        }
    }

    public override bool? CaseInsensitive => Column.GetCaseInsensitive();

    public override string? Value
    {
        get => QueryUtility.ChangeType(_value, typeof(string)) as string;
        set => _value = QueryUtility.ChangeType(value, Column.GetPropertyType());
    }

    internal void SetValue<TValue>(TValue value)
    {
        if (IsNoNeedToSetValue())
        {
            _value = null;
            return;
        }

        _value = value;
    }

    internal TValue? GetValue<TValue>()
    {
        if (_value is null)
        {
            return default;
        }

        var value = QueryUtility.ChangeType(_value, typeof(TValue));
        return value is null ? default : (TValue)value;
    }

    public override bool IsActive() => _comparison != ComparisonOperator.Unset && (IsNoNeedToSetValue() || _value is not null);

    public override void Reset()
    {
        _value = null;
        Comparison = ComparisonOperator.Unset;
    }

    internal void ChangeColumn(IDataGridColumn column)
    {
        Column = column;
        Reset();
    }

    internal FilterCondition ToCondition() => new()
    {
        Logical = Logical,
        Key = Column.GetPropertyName(),
        Comparison = Comparison,
        CaseInsensitive = Column.GetCaseInsensitive(),
        Value = Value,
    };
}
