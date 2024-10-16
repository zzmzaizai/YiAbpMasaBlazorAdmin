namespace Enjoy.Blazor.Components.DataGrid.Internal;

[ParametersSettable]
public partial class DataGridBody<TItem> : IRefreshState
{
    private DataGridAdder<TItem> _adder = default!;
	private Virtualize<DataGridRowContext<TItem>>? _virtualize;

    [Parameter]
    [NotNull]
    public EDataGrid<TItem>? DataGrid { get; set; }

	private float VirtualizeItemSize => DataGrid.Dense ? 32 : 44;

    private ItemsProviderDelegate<DataGridRowContext<TItem>> VirtualizeItemsProvider { get; }

    public DataGridBody() 
    {
        VirtualizeItemsProvider = new(LoadVirtualizeItems);
    }

	public async Task RefreshStateAsync()
    {
        if (_virtualize is not null)
        {
            await _virtualize.RefreshDataAsync();
        }

        await InvokeAsync(StateHasChanged);
    }

    public async Task RefreshVirtualizeAsync()
    {
        if (_virtualize is not null)
        {
            await _virtualize.RefreshDataAsync();
        }
    }

    private ValueTask<ItemsProviderResult<DataGridRowContext<TItem>>> LoadVirtualizeItems(ItemsProviderRequest request)
    {
        var top = request.Count > 0 ? request.Count : 10;
        var data = DataGrid.RootDataContext.Children ?? [];
		var result = new ItemsProviderResult<DataGridRowContext<TItem>>(data.Skip(request.StartIndex).Take(top), data.Count);
        return ValueTask.FromResult(result);
    }

	internal Task RefreshAdderAsync()=> _adder.RefreshStateAsync();

    internal Task AppendNewItemAsync() => _adder.AppendNewItemAsync();

	internal Task ClearAdderItemsAsync() => _adder.ClearAdderItemsAsync();
}
