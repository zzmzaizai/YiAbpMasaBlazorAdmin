using System.ComponentModel;

namespace Enjoy.Blazor.Components.DataGrid.Internal;

[EditorBrowsable(EditorBrowsableState.Never)]
[ParametersSettable]
public partial class DataGridRow<TItem> : ComponentBase, IRefreshState
{
	private DataGridRowForm? _editForm;

	[Parameter]
	[NotNull]
	public IDataGrid<TItem>? DataGrid { get; set; }

	[NotNull]
	[Parameter]
	public DataGridRowContext<TItem>? Context { get; set; }

	internal DataGridRowRenderEventArgs<TItem>? RenderArgs { get; private set; }

	internal EventCallback<MouseEventArgs> OnRowDetailExpand =>
		EventCallback.Factory.Create<MouseEventArgs>(this, HandleOnRowDetailExpand);

	internal EventCallback<MouseEventArgs> OnRowChildExpand =>
		EventCallback.Factory.Create<MouseEventArgs>(this, HandleOnTreeRowExpandAsync);

	internal EventCallback<MouseEventArgs> OnSaveEditItem =>
		EventCallback.Factory.Create<MouseEventArgs>(this, HandleOnSaveEditItemAsync);

	internal EventCallback<MouseEventArgs> OnClearEditForm =>
		EventCallback.Factory.Create<MouseEventArgs>(this, ResetEditForm);

	internal EventCallback<MouseEventArgs> OnCancelEditing =>
		EventCallback.Factory.Create<MouseEventArgs>(this, HandleOnCancelEditingAsync);

	internal EventCallback<MouseEventArgs> OnResetEditForm =>
		EventCallback.Factory.Create<MouseEventArgs>(this, HandleOnResetEditFormAsync);

	internal EventCallback<MouseEventArgs> OnUpdateEdited =>
		EventCallback.Factory.Create<MouseEventArgs>(this, HandleOnUpdateEditedAsync);

	internal EventCallback<MouseEventArgs> OnUpdateEditing =>
		EventCallback.Factory.Create<MouseEventArgs>(this, HandleOnUpdateEditingAsync);

	internal EventCallback<MouseEventArgs> OnValidate =>
		EventCallback.Factory.Create<MouseEventArgs>(this, HandleOnValidateEditForm);

	private RenderFragment<FormContext> RenderForm => context => RenderRow;

	protected override void BuildRenderTree(RenderTreeBuilder builder)
	{
		RenderArgs ??= new DataGridRowRenderEventArgs<TItem>(Context.Data);
		DataGrid.OnBeforeRowRender?.Invoke(RenderArgs);

		if (Context.Editing || Context.Adding)
		{
			builder
				.OpenRazorComponent<DataGridRowForm>()
				.SetComponentParameter(nameof(DataGridRowForm.Model), Context.Data)
				.SetComponentFragment(nameof(DataGridRowForm.ChildContent), RenderForm)
				.SetComponentCapture(CaptureEditForm)
				.CloseComponent();
		}
		else
		{
			RenderRow(builder);
		}
	}

	protected override void OnAfterRender(bool firstRender)
	{
		if (Context.EditLoading)
		{
			Context.EditLoading = false;
			StateHasChanged();
		}
	}

	private void CaptureEditForm(object form) => _editForm = (DataGridRowForm)form;

	public Task RefreshStateAsync() => InvokeAsync(StateHasChanged);

	private async Task HandleOnRowDetailExpand()
	{
		if (Context.Locking)
			return;

		Context.Locking = true;
		Context.Opened = !Context.Opened;

		await Task.Delay(96);

		Context.Locking = false;
	}

	private async Task HandleOnTreeRowExpandAsync()
	{
		if (Context.Locking)
			return;

		Context.Locking = true;
		await Task.Delay(96);

		Context.Expanded = !Context.Expanded;
		if (Context.Expanded)
		{
			await DataGrid.LoadChildren(Context);
		}

		// If the parent node is selected, the child nodes will be selected synchronously with the parent node. 
		// When expanding the child nodes, the selected values need to be updated.
		if (Context.Selected)
		{
			await DataGrid.UpdateValue();
		}

		Context.Locking = false;
	}

	private Task HandleOnCancelEditingAsync()
	{
		Context.Editing = Context.EditLoading = false;
		Context.EditData = default;

		return RefreshStateAsync();
	}

	internal Task HandleOnUpdateEditingAsync()
	{
		Context.Editing = Context.EditLoading = true;
		Context.EditData = Context.Data.TryDeepClone();

		return RefreshStateAsync();
	}

	internal Task HandleOnUpdateEditedAsync()
	{
		if (Context.EditData is not null)
		{
			Context.Data = Context.EditData;
		}
		return HandleOnCancelEditingAsync();
	}

	private void HandleOnValidateEditForm() => _editForm?.Validate();

	internal void ResetEditForm() => _editForm?.Reset();

	internal bool ValidateEditForm() => _editForm?.Validate() ?? false;

	private Task HandleOnResetEditFormAsync()
	{
		Context.EditData = Context.Data.TryDeepClone();
		return RefreshStateAsync();
	}

	private Task HandleOnSaveEditItemAsync() => DataGrid.HandleOnSaveInlineEdit(this);

	private void RenderRow(RenderTreeBuilder builder)
	{
		builder
		   .OpenHtmlElement("e-dgrow")
		   .SetAttribute("role", "row")
		   .SetAttributeNotNull("name", Context.Name)
		   .SetAttributeNotNull("class", RenderArgs?.CssClass)
		   .SetTag("selected", Context.Selected)
		   .SetTag("indeterminate", Context.Indeterminate)
		   .SetAttribute("data-tbl-id", DataGrid.Id)
		   .SetAttributeIf("slot", "child", Context.Level > 1);

		builder
		   .OpenHtmlElement("e-dgrow-loading")
		   .SetTag("loading", Context.EditLoading)
		   .CloseElement();

		foreach (var column in DataGrid.LeafColumns)
		{
			builder.SetContent(column.RenderBodyCell(this));
		}

		if (DataGrid.ExpandTemplate is not null && Context.ShowDetail)
		{
			builder
			   .OpenHtmlElement("e-dgrow-detail")
			   .SetTag("colored")
			   .SetAttribute("slot", "detail")
			   .SetContent(DataGrid.ExpandTemplate(Context.Data))
			   .CloseElement();
		}

		if (DataGrid.IsTreeTable && Context.Expanded && Context.Children?.Count > 0)
		{
			foreach (var context in Context.Children)
			{
				builder
					.OpenRazorComponent<DataGridRow<TItem>>()
					.SetComponentParameter(nameof(DataGrid), DataGrid)
					.SetComponentParameter(nameof(Context), context)
					.AddKey(context)
					.CloseComponent();
			}
		}

		builder.CloseElement();
	}
}
