namespace Enjoy.Blazor.Components.DataGrid.Internal;

[ParametersSettable]
public partial class DataGridAdder<TItem>
{
	private readonly DataGridRowContext<TItem> _dataContext = new(new(), null) { Expanded = true };

	[Parameter]
	[NotNull]
	public EDataGrid<TItem>? DataGrid { get; set; }

	public Task RefreshStateAsync() => InvokeAsync(StateHasChanged);

	internal Task AppendNewItemAsync()
	{
		_dataContext.Children ??= [];
		_dataContext.Children.Add(new(new(), _dataContext));
		return InvokeAsync(StateHasChanged);
	}

	internal async Task ClearAdderItemsAsync()
	{
		if (_dataContext.Children?.Count > 0)
		{
			_dataContext.Selected = false;
			_dataContext.HasChildren = false;
			_dataContext.Children.Clear();

			await InvokeAsync(StateHasChanged);
		}
	}

	private async Task HandleOnCancel()
	{
		if (_dataContext.Children?.Count > 0)
		{
			foreach (var context in _dataContext.Children)
			{
				if (context.Selected)
				{
					_dataContext.Children.Remove(context);
				}
			}

			await RefreshStateAsync();
		}
	}

	private void HandleOnReset(MouseEventArgs e)
	{
		if (_dataContext.Children?.Count > 0)
		{
			foreach (var context in _dataContext.Children)
			{
				if (context.Selected)
				{
					context.ResetForm();
				}
			}
		}
	}

	private async Task HandleOnSave(MouseEventArgs e)
	{
		if (_dataContext.Children?.Count > 0)
		{
			foreach (var context in _dataContext.Children)
			{
				var valid = context.ValidateForm();
				if (valid != true)
				{
					return;
				}
			}

			var items = _dataContext.Children.Select(x => x.Data).ToList();
			await DataGrid.InlineAddCallback(items);
		}
	}
}
