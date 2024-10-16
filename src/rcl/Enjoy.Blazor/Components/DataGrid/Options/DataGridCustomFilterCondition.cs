namespace Enjoy.Blazor.Components.DataGrid.Internal;

public class DataGridCustomFilterCondition<TValue> : FilterCondition, IFilterCondition<TValue>
{
    private TValue? _value;
    private ComparisonOperator _comparison = ComparisonOperator.Unset;

    public string Id { get; }

    public override ComparisonOperator Comparison
    {
        get => _comparison;
        set
        {
            if (value == ComparisonOperator.IsEmpty || value == ComparisonOperator.IsNotEmpty)
            {
                _value = (TValue?)(object)string.Empty;
            }
            else if (value == ComparisonOperator.IsNull || value == ComparisonOperator.IsNotNull)
            {
                _value = default;
            }

            _comparison = value;
        }
    }

    public override string? Value
    {
        get => QueryUtility.ChangeType(_value, typeof(string)) as string;
        set => _value = (TValue?)QueryUtility.ChangeType(value, typeof(TValue));
    }

    public DataGridCustomFilterCondition()
    {
        Id = Guid.NewGuid().ToString("N");
    }

    public override bool IsActive() => _comparison != ComparisonOperator.Unset && 
        (IsNoNeedToSetValue() || _value is not null);

    public override void Reset()
    {
        _value = default;
        Comparison = ComparisonOperator.Unset;
    }

    TValue? IFilterCondition<TValue>.Value
    {
        get => _value;
        set
        {
            if (IsNoNeedToSetValue())
            {
                _value = default;
                return;
            }
            _value = value;

        }
    }
}
