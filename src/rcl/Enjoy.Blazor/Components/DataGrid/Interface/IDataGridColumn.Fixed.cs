namespace Enjoy.Blazor.Components.DataGrid.Internal;

public partial interface IDataGridColumn
{
    (bool Fixed, bool Tail) GetFrozen();

    void SetFrozrn((bool Fixed, bool Tail) value);

    bool IsFrozen();

    bool IsFrozen(out bool start, out bool end);

    bool IsFixed();

    bool IsTail();
}