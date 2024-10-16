namespace Enjoy.Blazor.Components.DataGrid.Internal;
public class DataGridColumnStateCache
{
	internal bool Visible { get; set; }

	internal bool Sortable { get; set; }

	internal bool Reorderable { get; set; }

	internal bool Resizable { get; set; }

	internal bool Groupable { get; set; }

	internal (bool Fixed,bool Tail) Frozen { get; set; }
}
