namespace Enjoy.Blazor.Components;

[ParametersSettable]
[CascadingTypeParameter(nameof(TItem))]
public partial class DataGridNested<TItem> : DataGridParametersBase<TItem> where TItem : class, new()
{
	/// <summary>
	/// Load sub data callback.
	/// </summary>
	[Parameter]
	public Func<TItem, Task<ICollection<TItem>>>? OnLoadChildData { get; set; }

	/// <summary>
	/// Converter for obtaining data from child nodes.
	/// </summary>
	[Parameter]
	public Func<TItem, ICollection<TItem>?>? ChildrenConverter { get; set; }

	/// <summary>
	/// 获取/设置 子节点属性名称
	/// </summary>
	[Parameter]
	public string? ChildrenProperty { get; set; }

	/// <summary>
	/// 获取/设置 有子节点属性名称
	/// </summary>
	[Parameter]
	public string? HasChildrenProperty { get; set; }

	protected override void OnInitialized()
	{
		if (DataGrid is not null)
		{
			DataGrid.OnLoadChildData = OnLoadChildData;
			DataGrid.HasChildrenGetter = PropertyAccess.BuildBoolGetter<TItem>(HasChildrenProperty);
			DataGrid.ChildrenConverter = ChildrenConverter is null
				? PropertyAccess.BuildCollectionGetter<TItem>(ChildrenProperty)
				: ChildrenConverter;

			DataGrid.IsTreeTable = DataGrid.ChildrenConverter is not null || (OnLoadChildData is not null && DataGrid.HasChildrenGetter is not null);
		}
	}
}