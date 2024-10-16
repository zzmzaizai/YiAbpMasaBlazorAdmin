namespace Enjoy.Blazor.Components;

[ParametersSettable]
[CascadingTypeParameter(nameof(TItem))]
public partial class DataGridAuthorize<TItem> : DataGridParametersBase<TItem> where TItem : class, new()
{
	/// <summary>
	/// 获得/设置 权限判定方法
	/// </summary>
	[Parameter]
	public Func<string, bool>? OnAuthorize { get; set; }

	protected override void OnInitialized()
	{
		if (DataGrid is not null)
		{
			DataGrid.OnAuthorize = OnAuthorize;
		}
	}
}
