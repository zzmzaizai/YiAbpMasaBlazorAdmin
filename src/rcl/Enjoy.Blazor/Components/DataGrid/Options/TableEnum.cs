namespace Enjoy.Blazor.Components.DataGrid.Internal;

public class TableEnum<TEnum> where TEnum : Enum
{
    public required string Name { get; set; }

    public required TEnum Value { get; set; }

    public string? Symbol { get; set; }
}