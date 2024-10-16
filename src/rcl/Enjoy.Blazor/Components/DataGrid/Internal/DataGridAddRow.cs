namespace Enjoy.Blazor.Components.DataGrid.Internal;

public sealed class DataGridAddRow<TItem> : DataGridRow<TItem>, IDisposable
{
	protected override void OnInitialized()
	{
		if (Context.Adding)
		{
			Context.OnFormReset += ResetEditForm;
			Context.OnFormValidate += ValidateEditForm;
			Context.OnRefreshState += RefreshStateAsync;
		}
	}

	void IDisposable.Dispose()
	{
		if (Context.Adding)
		{
			Context.OnFormReset -= ResetEditForm;
			Context.OnFormValidate -= ValidateEditForm;
			Context.OnRefreshState -= RefreshStateAsync;
		}
		GC.SuppressFinalize(this);
	}
}
