using Enjoy.Blazor.Components.DataGrid.Internal;
using Enjoy.Blazor.Extensions;
using Enjoy.Blazor.Options;

namespace Enjoy.Blazor.Components;

public partial class EDataGrid<TItem>
{
	private readonly Dictionary<string, bool> _permissions = [];

	async Task InlineEditCallback(DataGridRow<TItem> row)
	{
		if (OnSaveAsync is null)
		{
			await Popup.ConfirmAsync(
				I18nT(EnjoyI18nKey.DataGrid_Confirm_Title),
				string.Format(I18nT(EnjoyI18nKey.DataGrid_Editor_CallbackPrompt), nameof(OnSaveAsync)),
				AlertTypes.Warning);
		}
		else if (row.Context.EditData is null)
		{
			await Popup.ConfirmAsync(
				I18nT(EnjoyI18nKey.DataGrid_Confirm_Title),
				I18nT(EnjoyI18nKey.DataGrid_Editor_SelectPrompt),
				AlertTypes.Warning);
		}
		else
		{
			try
			{
				if (await OnSaveAsync([row.Context.EditData], false))
					await row.HandleOnUpdateEditedAsync();
			}
			catch (Exception ex)
			{
				await Popup.ConfirmAsync(I18nT(EnjoyI18nKey.DataGrid_Confirm_Title), ex.Message, AlertTypes.Error);
			}
		}
	}

	async Task PopupEditCallback(TItem? item)
	{
		if (EditTemplate is null)
		{
			await Popup.ConfirmAsync(
				I18nT(EnjoyI18nKey.DataGrid_Confirm_Title),
				string.Format(I18nT(EnjoyI18nKey.DataGrid_Editor_TemplatePrompt), nameof(EditTemplate)),
				AlertTypes.Warning);
		}
		else if (OnSaveAsync is null)
		{
			await Popup.ConfirmAsync(
				I18nT(EnjoyI18nKey.DataGrid_Confirm_Title),
				string.Format(I18nT(EnjoyI18nKey.DataGrid_Editor_CallbackPrompt), nameof(OnSaveAsync)),
				AlertTypes.Warning);
		}
		else if (item is null)
		{
			await Popup.ConfirmAsync(
				I18nT(EnjoyI18nKey.DataGrid_Confirm_Title),
				I18nT(EnjoyI18nKey.DataGrid_Editor_SelectPrompt),
				AlertTypes.Warning);
		}
		else
		{
			var OnConfirmAsync = async (EditContext ctx) =>
			{
				try
				{
					if (await OnSaveAsync(new TItem[] { item }, false))
					{
						await RefreshAsync(false);
					}
				}
				catch (Exception ex)
				{
					await Popup.ConfirmAsync(
						I18nT(EnjoyI18nKey.DataGrid_Confirm_Title),
						ex.Message,
						AlertTypes.Error);
				}
			};

			await Popup.EditDialogAsync<TItem>(new Dictionary<string, object?>() {
				{nameof(PopupEditDialog<TItem>.CaptureRef),new Action<IRefreshState>(x=> _editForm= x) },
				{nameof(PopupEditDialog<TItem>.BodyTemplate),EditTemplate },
				{nameof(PopupEditDialog<TItem>.IsAdd),false },
				{nameof(PopupEditDialog<TItem>.MaxWidth),PopupDialogWidth },
				{nameof(PopupEditDialog<TItem>.Model),item },
				{nameof(PopupEditDialog<TItem>.IsScrolling),true },
				{nameof(PopupEditDialog<TItem>.Title),I18nT(EnjoyI18nKey.DataGrid_Editor_EditText) },
				{nameof(PopupEditDialog<TItem>.IsKeyboard),true },
				{nameof(PopupEditDialog<TItem>.ShowLoading),true },
				{nameof(PopupEditDialog<TItem>.OnConfirmAsync),OnConfirmAsync},
				{nameof(PopupEditDialog<TItem>.CancelText),I18nT(EnjoyI18nKey.DataGrid_Editor_CancelText) },
				{nameof(PopupEditDialog<TItem>.ConfirmText),I18nT(EnjoyI18nKey.DataGrid_Editor_ConfirmText) },
			});
		}
	}

	async Task PopupAddCallback()
	{
		if (EditTemplate is null)
		{
			await Popup.ConfirmAsync(
				I18nT(EnjoyI18nKey.DataGrid_Confirm_Title),
				string.Format(I18nT(EnjoyI18nKey.DataGrid_Editor_TemplatePrompt), nameof(EditTemplate)),
				AlertTypes.Warning);
		}
		else if (OnSaveAsync is null)
		{
			await Popup.ConfirmAsync(
				I18nT(EnjoyI18nKey.DataGrid_Confirm_Title),
				string.Format(I18nT(EnjoyI18nKey.DataGrid_Editor_CallbackPrompt), nameof(OnSaveAsync)),
				AlertTypes.Warning);
		}
		else
		{
			var item = new TItem();
			var OnConfirmAsync = async (EditContext ctx) =>
			{
				try
				{
					if (await OnSaveAsync([item], true))
					{
						await RefreshAsync(false);
					}
				}
				catch (Exception ex)
				{
					await Popup.ConfirmAsync(
						I18nT(EnjoyI18nKey.DataGrid_Confirm_Title),
						ex.Message,
						AlertTypes.Error);
				}
			};

			await Popup.EditDialogAsync<TItem>(new Dictionary<string, object?>() {
				{nameof(PopupEditDialog<TItem>.CaptureRef),new Action<IRefreshState>(x=> _editForm= x) },
				{nameof(PopupEditDialog<TItem>.BodyTemplate),EditTemplate },
				{nameof(PopupEditDialog<TItem>.IsAdd),true },
				{nameof(PopupEditDialog<TItem>.MaxWidth),PopupDialogWidth },
				{nameof(PopupEditDialog<TItem>.Model),item },
				{nameof(PopupEditDialog<TItem>.IsScrolling),true },
				{nameof(PopupEditDialog<TItem>.Title),I18nT(EnjoyI18nKey.DataGrid_Editor_AddText)},
				{nameof(PopupEditDialog<TItem>.IsKeyboard),true },
				{nameof(PopupEditDialog<TItem>.ShowLoading),true },
				{nameof(PopupEditDialog<TItem>.OnConfirmAsync),OnConfirmAsync},
				{nameof(PopupEditDialog<TItem>.CancelText),I18nT(EnjoyI18nKey.DataGrid_Editor_CancelText) },
				{nameof(PopupEditDialog<TItem>.ConfirmText),I18nT(EnjoyI18nKey.DataGrid_Editor_ConfirmText) },
			});
		}
	}

	async Task DeleteCallback(IEnumerable<TItem> items)
	{
		if (!items.Any())
		{
			await Popup.ConfirmAsync(
				I18nT(EnjoyI18nKey.DataGrid_Confirm_Title),
				I18nT(EnjoyI18nKey.DataGrid_Editor_SelectPrompt),
				AlertTypes.Warning);
		}
		else if (OnDeleteAsync is null)
		{
			await Popup.ConfirmAsync(
				I18nT(EnjoyI18nKey.DataGrid_Confirm_Title),
				string.Format(I18nT(EnjoyI18nKey.DataGrid_Editor_CallbackPrompt), nameof(OnDeleteAsync)),
				AlertTypes.Warning);
		}
		else
		{
			if (await Popup.ConfirmAsync(
				I18nT(EnjoyI18nKey.DataGrid_Confirm_Title),
				I18nT(EnjoyI18nKey.DataGrid_Editor_DeletePrompt),
				AlertTypes.Warning))
			{
				try
				{
					if (await OnDeleteAsync(items))
						await RefreshAsync(false);
				}
				catch (Exception ex)
				{
					await Popup.ConfirmAsync(
						I18nT(EnjoyI18nKey.DataGrid_Confirm_Title),
						ex.Message,
						AlertTypes.Error);
				}
			}
		}
	}

	async Task ExportCallback()
	{
		try
		{
			if (OnExportAsync is null)
			{
				await Popup.ConfirmAsync(
					I18nT(EnjoyI18nKey.DataGrid_Confirm_Title),
					string.Format(I18nT(EnjoyI18nKey.DataGrid_Editor_CallbackPrompt), nameof(OnExportAsync)),
					AlertTypes.Warning);
			}
			else
			{
				await _mask.ShowAsync();
				await OnExportAsync(BuildQueryDataArgs());
				await _mask.CloseAsync();
			}
		}
		catch (Exception ex)
		{
			await Popup.ConfirmAsync(
				I18nT(EnjoyI18nKey.DataGrid_Confirm_Title),
				ex.Message,
				AlertTypes.Error);
		}
	}

	async Task IDataGrid<TItem>.HandleOnSaveInlineEdit(DataGridRow<TItem> row)
	{
		if (row.ValidateEditForm())
			await InlineEditCallback(row);
	}

	async Task IDataGrid<TItem>.HandleOnActionClick(MouseEventArgs e, MButton button, DataGridRow<TItem>? row)
	{
		var confirmed = true;
		if (button.Attributes.TryGetValue("confirm", out object? confirm))
		{
			confirmed = await Popup.ConfirmAsync(
				I18nT(EnjoyI18nKey.DataGrid_Confirm_Title),
				confirm?.ToString() ?? I18nT(EnjoyI18nKey.DataGrid_Confirm_Text),
				AlertTypes.Warning);
		}
		if (confirmed)
		{
			if (button.OnClick.HasDelegate)
			{
				var args = new DataGridMouseEventArgs<TItem>(e, row?.Context.Data);
				await button.OnClick.InvokeAsync(args);

				if (button.Attributes.ContainsKey("reload"))
					await RefreshAsync(false);
			}

			else if (button.Attributes.ContainsKey("add"))
			{
				if (button.Attributes.ContainsKey("inline"))
					await _body.AppendNewItemAsync();
				else
					await PopupAddCallback();
			}

			else if (button.Attributes.ContainsKey("delete"))
			{
				var list = new List<TItem>();
				if (row is not null)
					list.Add(row.Context.Data);
				else if (Value?.Count > 0)
					list.AddRange(Value);

				await DeleteCallback(list);
			}

			else if (button.Attributes.ContainsKey("edit"))
			{
				//行内编辑模式
				if (row is not null && button.Attributes.ContainsKey("inline"))
					await row.HandleOnUpdateEditingAsync();
				else
				{
					//工具栏编辑
					var item = row?.Context.Data;
					if (row is null && Value?.Count > 0)
					{
						item = Value[0];
					}
					await PopupEditCallback(item);
				}
			}

			else if (button.Attributes.ContainsKey("export"))
				await ExportCallback();

			else if (button.Attributes.ContainsKey("reload"))
				await RefreshAsync(false);
		}
	}

	bool IAuthority.CheckPermission(string code)
	{
		if (OnAuthorize is null)
			return false;
		
		if (_permissions.TryGetValue(code, out bool value))
			return value;
		else
		{
			var result = OnAuthorize(code);
			_permissions.Add(code, result);

			return result;
		}
	}
}
