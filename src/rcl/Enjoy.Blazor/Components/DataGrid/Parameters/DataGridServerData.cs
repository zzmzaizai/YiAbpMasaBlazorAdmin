namespace Enjoy.Blazor.Components;

[ParametersSettable]
[CascadingTypeParameter(nameof(TItem))]
public partial class DataGridServerData<TItem> : DataGridParametersBase<TItem> where TItem : class, new()
{
	/// <summary>
	/// 获取/设置 远程数据加载方法
	/// </summary>
	[Parameter]
	public Func<QueryDataArgs, Task<QueryDataResult<TItem>>>? OnLoadData { get; set; }

	/// <summary>
	/// 获得/设置 保存按钮异步回调方法
	/// </summary>
	[Parameter]
	public Func<IEnumerable<TItem>, bool, Task<bool>>? OnSaveAsync { get; set; }

	/// <summary>
	/// 获得/设置 删除按钮异步回调方法
	/// </summary>
	[Parameter]
	public Func<IEnumerable<TItem>, Task<bool>>? OnDeleteAsync { get; set; }

	/// <summary>
	/// 获得/设置 导出按钮异步回调方法
	/// </summary>
	[Parameter]
	public Func<QueryDataArgs, Task>? OnExportAsync { get; set; }

	protected override void OnInitialized()
	{
		if (DataGrid is not null)
		{
			DataGrid.OnLoadData = OnLoadData;
			DataGrid.OnSaveAsync = OnSaveAsync;
			DataGrid.OnDeleteAsync = OnDeleteAsync;
			DataGrid.OnExportAsync = OnExportAsync;
		}
	}
}
