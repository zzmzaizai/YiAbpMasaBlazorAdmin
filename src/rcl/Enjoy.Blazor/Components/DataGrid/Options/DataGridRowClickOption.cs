namespace Enjoy.Blazor.Components.DataGrid.Internal;

/// <param name="IsDblClick"></param>
/// <param name="RowName"></param>
/// <param name="ColId"></param>
/// <param name="Detail"> A count of consecutive clicks that happened in a short amount of time, incremented by one. </param>
/// <param name="ScreenX"> The X coordinate of the mouse pointer in global (screen) coordinates. </param>
/// <param name="ScreenY"> The Y coordinate of the mouse pointer in global (screen) coordinates. </param>
/// <param name="ClientX"> The X coordinate of the mouse pointer in local (DOM content) coordinates. </param>
/// <param name="ClientY"> The Y coordinate of the mouse pointer in local (DOM content) coordinates. </param>
/// <param name="OffsetX"> The X coordinate of the mouse pointer in relative (Target Element) coordinates. </param>
/// <param name="OffsetY"> The Y coordinate of the mouse pointer in relative (Target Element) coordinates. </param>
/// <param name="PageX"> The X coordinate of the mouse pointer relative to the whole document. </param>
/// <param name="PageY"> The Y coordinate of the mouse pointer relative to the whole document. </param>
/// <param name="MovementX"> The X coordinate of the mouse pointer relative to the position of the last mousemove event. </param>
/// <param name="MovementY"> The Y coordinate of the mouse pointer relative to the position of the last mousemove event. </param>
/// <param name="Button"> The button number that was pressed when the mouse event was fired.</param>
/// <param name="CtrlKey"> <c>true</c> if the control key was down when the event was fired. <c>false</c> otherwise. </param>
/// <param name="ShiftKey"> <c>true</c> if the shift key was down when the event was fired. <c>false</c> otherwise. </param>
/// <param name="AltKey"> <c>true</c> if the alt key was down when the event was fired. <c>false</c> otherwise. </param>
/// <param name="MetaKey"> <c>true</c> if the meta key was down when the event was fired. <c>false</c> otherwise. </param>
public record DataGridRowClickOption(
	bool IsDblClick,
	string RowName,
	string? ColId,
	long Detail,
	double ScreenX,
	double ScreenY,
	double ClientX,
	double ClientY,
	double OffsetX,
	double OffsetY,
	double PageX,
	double PageY,
	double MovementX,
	double MovementY,
	long Button,
	long Buttons,
	bool CtrlKey,
	bool ShiftKey,
	bool AltKey,
	bool MetaKey,
	string? Type);
