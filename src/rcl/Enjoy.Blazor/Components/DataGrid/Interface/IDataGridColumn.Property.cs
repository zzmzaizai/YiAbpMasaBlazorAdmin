namespace Enjoy.Blazor.Components.DataGrid.Internal;

public partial interface IDataGridColumn
{
    bool IsString { get; }

    bool IsNumeric { get; }

    bool IsEnumerable { get; }

    bool IsDateRelated { get; }

    bool IsEnum { get; }

    bool IsBool { get; }

    string? GetPropertyName();

    Type? GetPropertyType();
}