using System.ComponentModel;

namespace Enjoy.Blazor.Components.DataGrid.Internal;

public enum ColumnType : int
{
	/// <summary>
	/// 序号列
	/// </summary>
	[Description("序号列")]
	Index = 1000,

	/// <summary>
	/// 展开列
	/// </summary>
	[Description("展开列")]
	Toggle = 2000,

	/// <summary>
	/// 选择列
	/// </summary>
	[Description("选择列")]
	Select = 3000,

	/// <summary>
	/// 数据列
	/// </summary>
	[Description("数据列")]
	Data = 4000,

	/// <summary>
	/// 工具列
	/// </summary>
	[Description("工具列")]
	Tool = 5000,

	/// <summary>
	/// 列组
	/// </summary>
	[Description("列组")]
	Groups = 6000,

	/// <summary>
	/// 分组
	/// </summary>
	[Description("分组")]
	Grouping = 7000,

	/// <summary>
	/// 树节点
	/// </summary>
	[Description("树节点")]
	Tree = 8000,
}
