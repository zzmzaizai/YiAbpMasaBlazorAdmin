using System.Runtime.CompilerServices;
using System.Text.Json;

namespace Enjoy.Blazor.Extensions;

public static class RenderTreeBuilderExtensions
{
	private const int DIFF = 10000;

	public static readonly RenderFragment Empty = new(builder => { });

	public static RenderTreeBuilder SetReferenceCapture(this RenderTreeBuilder builder, Action<ElementReference> elementReferenceCaptureAction, [CallerLineNumber] int sequence = 0)
	{
		builder.AddElementReferenceCapture(sequence, elementReferenceCaptureAction);
		return builder;
	}

	public static RenderTreeBuilder SetComponentCapture(this RenderTreeBuilder builder, Action<object> componentReferenceCaptureAction, [CallerLineNumber] int sequence = 0)
	{
		builder.AddComponentReferenceCapture(sequence, componentReferenceCaptureAction);
		return builder;
	}

	public static RenderTreeBuilder OpenFramesRegion(this RenderTreeBuilder builder, [CallerLineNumber] int sequence = 0)
	{
		builder.OpenRegion(sequence);
		return builder;
	}

	public static RenderTreeBuilder CloseFramesRegion(this RenderTreeBuilder builder)
	{
		builder.CloseRegion();
		return builder;
	}

	public static RenderTreeBuilder OpenHtmlElement(this RenderTreeBuilder builder, string elementName, [CallerLineNumber] int sequence = 0)
	{
		builder.OpenElement(sequence, elementName);
		return builder;
	}

	public static RenderTreeBuilder OpenRazorComponent<TComponent>(this RenderTreeBuilder builder, [CallerLineNumber] int sequence = 0) where TComponent : notnull, IComponent
	{
		builder.OpenComponent<TComponent>(sequence);
		return builder;
	}

	public static RenderTreeBuilder CloseHtmlElement(this RenderTreeBuilder builder)
	{
		builder.CloseElement();
		return builder;
	}

	public static RenderTreeBuilder CloseRazorComponent(this RenderTreeBuilder builder)
	{
		builder.CloseComponent();
		return builder;
	}

	public static RenderTreeBuilder SetComponentParameter<T>(this RenderTreeBuilder builder, string name, T? value, [CallerLineNumber] int sequence = 0)
	{
		builder.AddComponentParameter(sequence, name, value);
		return builder;
	}

	public static RenderTreeBuilder SetComponentParameterIf<T>(this RenderTreeBuilder builder, string name, T? value, bool where, [CallerLineNumber] int sequence = 0)
	{
		if (where)
			builder.AddComponentParameter(sequence, name, value);
		return builder;
	}

	public static RenderTreeBuilder SetComponentFragment(this RenderTreeBuilder builder, string name, RenderFragment? value, [CallerLineNumber] int sequence = 0)
	{
		if (value is not null)
			builder.AddComponentParameter(sequence, name, value);
		return builder;
	}

	public static RenderTreeBuilder SetComponentFragment(this RenderTreeBuilder builder, string name, MarkupString? value, [CallerLineNumber] int sequence = 0)
	{
		if (value.HasValue)
			builder.AddComponentParameter(sequence, name, new RenderFragment(x => x.AddContent(0, value)));

		return builder;
	}

	public static RenderTreeBuilder SetComponentFragment(this RenderTreeBuilder builder, string name, string? value, [CallerLineNumber] int sequence = 0)
	{
		if (!string.IsNullOrEmpty(value))
			builder.AddComponentParameter(sequence, name, new RenderFragment(x => x.AddContent(0, value)));

		return builder;
	}

	public static RenderTreeBuilder SetComponentFragment<T>(this RenderTreeBuilder builder, string name, RenderFragment<T>? value, [CallerLineNumber] int sequence = 0)
	{
		if (value is not null)
			builder.AddComponentParameter(sequence, name, value);

		return builder;
	}

	public static RenderTreeBuilder SetComponentFragmentIf(this RenderTreeBuilder builder, string name, RenderFragment? value, bool where, [CallerLineNumber] int sequence = 0)
	{
		if (where)
			builder.AddComponentParameter(sequence, name, value);

		return builder;
	}

	public static RenderTreeBuilder SetComponentFragmentCase(this RenderTreeBuilder builder, string name, string? trueValue, string? falseValue, bool where, [CallerLineNumber] int sequence = 0)
	{
		if (where)
			builder.SetComponentFragment(name, trueValue, sequence);
		else
			builder.SetComponentFragment(name, falseValue, sequence);

		return builder;
	}

	public static RenderTreeBuilder SetTag(this RenderTreeBuilder builder, string name, bool value, [CallerLineNumber] int sequence = 0)
	{
		if (value)
			builder.AddAttribute(sequence, name);

		return builder;
	}

	public static RenderTreeBuilder SetTag(this RenderTreeBuilder builder, string name, [CallerLineNumber] int sequence = 0)
	{
		builder.AddAttribute(sequence, name);
		return builder;
	}

	public static RenderTreeBuilder SetAttribute(this RenderTreeBuilder builder, string name, bool? value, [CallerLineNumber] int sequence = 0)
	{
		if (value == true)
			builder.AddAttribute(sequence, name, "true");
		else
			builder.AddAttribute(sequence, name, "false");

		return builder;
	}

	public static RenderTreeBuilder SetAttribute(this RenderTreeBuilder builder, string name, int? value, [CallerLineNumber] int sequence = 0)
	{
		builder.AddAttribute(sequence, name, value);
		return builder;
	}

	public static RenderTreeBuilder SetAttribute(this RenderTreeBuilder builder, string name, float? value, [CallerLineNumber] int sequence = 0)
	{
		builder.AddAttribute(sequence, name, value);
		return builder;
	}

	public static RenderTreeBuilder SetAttribute(this RenderTreeBuilder builder, string name, double? value, [CallerLineNumber] int sequence = 0)
	{
		builder.AddAttribute(sequence, name, value);
		return builder;
	}

	public static RenderTreeBuilder SetAttribute(this RenderTreeBuilder builder, string name, string? value, [CallerLineNumber] int sequence = 0)
	{
		builder.AddAttribute(sequence, name, value);
		return builder;
	}

	public static RenderTreeBuilder SetAttribute(this RenderTreeBuilder builder, string name, Enum? value, [CallerLineNumber] int sequence = 0)
	{
		builder.AddAttribute(sequence, name, value?.GetDescription());
		return builder;
	}

	public static RenderTreeBuilder SetAttribute(this RenderTreeBuilder builder, string name, Array? value, [CallerLineNumber] int sequence = 0)
	{
		if (value?.Length > 0)
			builder.AddAttribute(sequence, name, new MarkupString(JsonSerializer.Serialize(value)));

		return builder;
	}

	public static RenderTreeBuilder SetAttribute(this RenderTreeBuilder builder, string name, CultureInfo? value, [CallerLineNumber] int sequence = 0)
	{
		builder.AddAttribute(sequence, name, value?.Name);
		return builder;
	}

	public static RenderTreeBuilder SetAttribute(this RenderTreeBuilder builder, string name, object? value, [CallerLineNumber] int sequence = 0)
	{
		builder.AddAttribute(sequence, name, value);
		return builder;
	}

	public static RenderTreeBuilder SetAttributeNotNull(this RenderTreeBuilder builder, string name, bool? value, [CallerLineNumber] int sequence = 0)
	{
		if (value.HasValue)
			builder.AddAttribute(sequence, name, value.Value ? "true" : "false");

		return builder;
	}

	public static RenderTreeBuilder SetAttributeNotNull(this RenderTreeBuilder builder, string name, int? value, [CallerLineNumber] int sequence = 0)
	{
		if (value.HasValue)
			builder.AddAttribute(sequence, name, value);

		return builder;
	}

	public static RenderTreeBuilder SetAttributeNotNull(this RenderTreeBuilder builder, string name, float? value, [CallerLineNumber] int sequence = 0)
	{
		if (value.HasValue)
			builder.AddAttribute(sequence, name, value);

		return builder;
	}

	public static RenderTreeBuilder SetAttributeNotNull(this RenderTreeBuilder builder, string name, double? value, [CallerLineNumber] int sequence = 0)
	{
		if (value.HasValue)
			builder.AddAttribute(sequence, name, value);

		return builder;
	}

	public static RenderTreeBuilder SetAttributeNotNull(this RenderTreeBuilder builder, string name, string? value, [CallerLineNumber] int sequence = 0)
	{
		if (!string.IsNullOrEmpty(value))
			builder.AddAttribute(sequence, name, value);

		return builder;
	}

	public static RenderTreeBuilder SetAttributeNotNull(this RenderTreeBuilder builder, string name, Enum? value, [CallerLineNumber] int sequence = 0)
	{
		if (value is not null)
			builder.AddAttribute(sequence, name, value?.GetDescription());

		return builder;
	}

	public static RenderTreeBuilder SetAttributeNotNull(this RenderTreeBuilder builder, string name, Array? value, [CallerLineNumber] int sequence = 0)
	{
		if (value?.Length > 0)
			builder.AddAttribute(sequence, name, new MarkupString(JsonSerializer.Serialize(value)));

		return builder;
	}

	public static RenderTreeBuilder SetAttributeNotNull(this RenderTreeBuilder builder, string name, CultureInfo? value, [CallerLineNumber] int sequence = 0)
	{
		if (value is not null)
			builder.AddAttribute(sequence, name, value?.Name);

		return builder;
	}

	public static RenderTreeBuilder SetAttributeNotNull(this RenderTreeBuilder builder, string name, object? value, [CallerLineNumber] int sequence = 0)
	{
		if (value is not null)
			builder.AddAttribute(sequence, name, value);

		return builder;
	}

	public static RenderTreeBuilder SetAttributeIf(this RenderTreeBuilder builder, string name, bool where, [CallerLineNumber] int sequence = 0)
	{
		if (where)
			builder.AddAttribute(sequence, name);

		return builder;
	}

	public static RenderTreeBuilder SetAttributeIf(this RenderTreeBuilder builder, string name, Func<string> value, bool where, [CallerLineNumber] int sequence = 0)
	{
		if (where)
			builder.AddAttribute(sequence, name, value());

		return builder;
	}

	public static RenderTreeBuilder SetAttributeIf<TValue>(this RenderTreeBuilder builder, string name, TValue? value, Func<TValue?, bool> where, [CallerLineNumber] int sequence = 0)
	{
		if (where(value))
			builder.AddAttribute(sequence, name, value);

		return builder;
	}

	public static RenderTreeBuilder SetAttributeIf<TValue>(this RenderTreeBuilder builder, string name, TValue? value, bool where, [CallerLineNumber] int sequence = 0)
	{
		if (where)
			builder.AddAttribute(sequence, name, value);

		return builder;
	}

	public static RenderTreeBuilder SetAttributeCase<TValue1, TValue2>(this RenderTreeBuilder builder, string name, TValue1? trueValue, TValue2? falseValue, bool where, [CallerLineNumber] int sequence = 0)
	{
		if (where)
			builder.AddAttribute(sequence, name, trueValue);
		else
			builder.AddAttribute(sequence + DIFF, name, falseValue);

		return builder;
	}

	public static RenderTreeBuilder SetAttributes(this RenderTreeBuilder builder, IEnumerable<KeyValuePair<string, object>>? attributes, [CallerLineNumber] int sequence = 0)
	{
		if (attributes is not null)
			builder.AddMultipleAttributes(sequence, attributes);

		return builder;
	}

	public static RenderTreeBuilder AppendContent<TValue>(this RenderTreeBuilder builder, Action<RenderTreeBuilder, TValue>? action, TValue value, [CallerLineNumber] int sequence = 0)
	{
		if (action is not null)
		{
			builder.OpenRegion(sequence);
			action(builder, value);
			builder.CloseRegion();
		}

		return builder;
	}

	public static RenderTreeBuilder SetContent(this RenderTreeBuilder builder, MarkupString markupContent, [CallerLineNumber] int sequence = 0)
	{
		builder.AddContent(sequence, markupContent);
		return builder;
	}

	public static RenderTreeBuilder SetContentIf(this RenderTreeBuilder builder, MarkupString markupContent, bool where, [CallerLineNumber] int sequence = 0)
	{
		if (where)
			builder.AddContent(sequence, markupContent);

		return builder;
	}

	public static RenderTreeBuilder SetContentCase(this RenderTreeBuilder builder, MarkupString trueMarkupContent, MarkupString falseMarkupContent, bool where, [CallerLineNumber] int sequence = 0)
	{
		if (where)
			builder.AddContent(sequence, trueMarkupContent);
		else
			builder.AddContent(sequence + DIFF, falseMarkupContent);

		return builder;
	}

	public static RenderTreeBuilder SetContent(this RenderTreeBuilder builder, string? textContent, [CallerLineNumber] int sequence = 0)
	{
		if (!string.IsNullOrEmpty(textContent))
			builder.AddContent(sequence, textContent);

		return builder;
	}

	public static RenderTreeBuilder SetContentIf(this RenderTreeBuilder builder, string? textContent, bool where, [CallerLineNumber] int sequence = 0)
	{
		if (where)
			builder.AddContent(sequence, textContent);

		return builder;
	}

	public static RenderTreeBuilder SetContentCase(this RenderTreeBuilder builder, string? trueTextContent, string? falseTextContent, bool where, [CallerLineNumber] int sequence = 0)
	{
		if (where)
			builder.AddContent(sequence, trueTextContent);
		else
			builder.AddContent(sequence + DIFF, falseTextContent);

		return builder;
	}

	public static RenderTreeBuilder SetContent(this RenderTreeBuilder builder, RenderFragment? fragment, [CallerLineNumber] int sequence = 0)
	{
		if (fragment is not null)
			builder.AddContent(sequence, fragment);

		return builder;
	}

	public static RenderTreeBuilder SetContentIf(this RenderTreeBuilder builder, RenderFragment? fragment, bool where, [CallerLineNumber] int sequence = 0)
	{
		if (where)
			builder.AddContent(sequence, fragment);

		return builder;
	}

	public static RenderTreeBuilder SetContentCase(this RenderTreeBuilder builder, RenderFragment? trueFragment, RenderFragment? falseFragment, bool where, [CallerLineNumber] int sequence = 0)
	{
		if (where)
			builder.AddContent(sequence, trueFragment);
		else
			builder.AddContent(sequence + DIFF, falseFragment);

		return builder;
	}

	public static RenderTreeBuilder SetContentForeach<T>(this RenderTreeBuilder builder, IReadOnlyList<T> items, Func<T, RenderFragment> render, [CallerLineNumber] int sequence = 0)
	{
		builder.OpenRegion(sequence);
		for (var index = 0; index < items.Count; index++)
			builder.AddContent(index, render(items[index]));
		builder.CloseRegion();

		return builder;
	}

	public static RenderTreeBuilder SetContent<TValue>(this RenderTreeBuilder builder, RenderFragment<TValue>? fragment, TValue value, [CallerLineNumber] int sequence = 0)
	{
		if (fragment is not null)
			builder.AddContent(sequence, fragment, value);

		return builder;
	}

	public static RenderTreeBuilder SetContentIf<TValue>(this RenderTreeBuilder builder, RenderFragment<TValue>? fragment, TValue value, bool where, [CallerLineNumber] int sequence = 0)
	{
		if (where)
			builder.AddContent(sequence, fragment, value);

		return builder;
	}

	public static RenderTreeBuilder SetContentCase<TValue>(this RenderTreeBuilder builder, RenderFragment<TValue>? trueFragment, RenderFragment<TValue>? falseFragment, TValue value, bool where, [CallerLineNumber] int sequence = 0)
	{
		if (where)
			builder.AddContent(sequence, trueFragment, value);

		else
			builder.AddContent(sequence + DIFF, falseFragment, value);

		return builder;
	}

	public static RenderTreeBuilder SetContentCase(this RenderTreeBuilder builder, RenderFragment? trueFragment, string? falseTextContent, bool where, [CallerLineNumber] int sequence = 0)
	{
		if (where)
			builder.AddContent(sequence, trueFragment);

		else
			builder.AddContent(sequence + DIFF, falseTextContent);

		return builder;
	}

	public static RenderTreeBuilder SetContentCase<TValue>(this RenderTreeBuilder builder, RenderFragment<TValue>? trueFragment, string? falseTextContent, TValue value, bool where, [CallerLineNumber] int sequence = 0)
	{
		if (where)
			builder.AddContent(sequence, trueFragment, value);

		else
			builder.AddContent(sequence + DIFF, falseTextContent);

		return builder;
	}

	public static RenderTreeBuilder SetContentPriority(this RenderTreeBuilder builder, RenderFragment? priorityFragment, string? elseTextContent, [CallerLineNumber] int sequence = 0)
	{
		if (priorityFragment is not null)
			builder.AddContent(sequence, priorityFragment);
		else
			builder.AddContent(sequence + DIFF, elseTextContent);

		return builder;
	}

	public static RenderTreeBuilder SetContentPriority<TValue>(this RenderTreeBuilder builder, RenderFragment<TValue>? priorityFragment, string? elseTextContent, TValue value, [CallerLineNumber] int sequence = 0)
	{
		if (priorityFragment is not null)
			builder.AddContent(sequence, priorityFragment, value);
		else
			builder.AddContent(sequence + DIFF, elseTextContent);

		return builder;
	}

	public static RenderTreeBuilder SetContentPriority(this RenderTreeBuilder builder, string? priorityTextContent, RenderFragment? elseFragment, [CallerLineNumber] int sequence = 0)
	{
		if (string.IsNullOrEmpty(priorityTextContent))
			builder.AddContent(sequence, elseFragment);
		else
			builder.AddContent(sequence + DIFF, priorityTextContent);

		return builder;
	}

	public static RenderTreeBuilder SetContentPriority<TValue>(this RenderTreeBuilder builder, string? priorityTextContent, RenderFragment<TValue>? elseFragment, TValue value, [CallerLineNumber] int sequence = 0)
	{
		if (string.IsNullOrEmpty(priorityTextContent))
			builder.AddContent(sequence, elseFragment, value);
		else
			builder.AddContent(sequence + DIFF, priorityTextContent);

		return builder;
	}

	public static RenderTreeBuilder SetEventCallback(this RenderTreeBuilder builder, string name, EventCallback? value, [CallerLineNumber] int sequence = 0)
	{
		if (value.HasValue)
			builder.AddAttribute(sequence, name, value);
		return builder;
	}

	public static RenderTreeBuilder SetEventCallback<TArgument>(this RenderTreeBuilder builder, string name, EventCallback<TArgument>? value, [CallerLineNumber] int sequence = 0)
	{
		if (value.HasValue)
			builder.AddAttribute(sequence, name, value);

		return builder;
	}

	public static RenderTreeBuilder SetEventCallback(this RenderTreeBuilder builder, string name, Action? value, IComponent receiver, [CallerLineNumber] int sequence = 0)
	{
		if (value is not null)
			builder.AddAttribute(sequence, name, EventCallback.Factory.Create(receiver, value));

		return builder;
	}

	public static RenderTreeBuilder SetEventCallback(this RenderTreeBuilder builder, string name, Func<Task>? value, IComponent receiver, [CallerLineNumber] int sequence = 0)
	{
		if (value is not null)
			builder.AddAttribute(sequence, name, EventCallback.Factory.Create(receiver, value));

		return builder;
	}

	public static RenderTreeBuilder SetEventCallback<TArgument>(this RenderTreeBuilder builder, string name, Action<TArgument>? value, IComponent receiver, [CallerLineNumber] int sequence = 0)
	{
		if (value is not null)
			builder.AddAttribute(sequence, name, EventCallback.Factory.Create(receiver, value));

		return builder;
	}

	public static RenderTreeBuilder SetEventCallback<TArgument>(this RenderTreeBuilder builder, string name, Func<TArgument, Task>? value, IComponent receiver, [CallerLineNumber] int sequence = 0)
	{
		if (value is not null)
			builder.AddAttribute(sequence, name, EventCallback.Factory.Create(receiver, value));

		return builder;
	}

	public static RenderTreeBuilder SetEventCallbackIf(this RenderTreeBuilder builder, string name, EventCallback? value, bool where, [CallerLineNumber] int sequence = 0)
	{
		if (where && value.HasValue)
			builder.AddAttribute(sequence, name, value);

		return builder;
	}

	public static RenderTreeBuilder SetEventCallbackIf<TArgument>(this RenderTreeBuilder builder, string name, EventCallback<TArgument>? value, bool where, [CallerLineNumber] int sequence = 0)
	{
		if (where && value.HasValue)
			builder.AddAttribute(sequence, name, value);

		return builder;
	}

	public static RenderTreeBuilder SetEventCallbackIf(this RenderTreeBuilder builder, string name, Action? value, IComponent receiver, bool where, [CallerLineNumber] int sequence = 0)
	{
		if (where && value is not null)
			builder.AddAttribute(sequence, name, EventCallback.Factory.Create(receiver, value));

		return builder;
	}

	public static RenderTreeBuilder SetEventCallbackIf(this RenderTreeBuilder builder, string name, Func<Task>? value, IComponent receiver, bool where, [CallerLineNumber] int sequence = 0)
	{
		if (where && value is not null)
			builder.AddAttribute(sequence, name, EventCallback.Factory.Create(receiver, value));

		return builder;
	}

	public static RenderTreeBuilder SetEventCallbackIf<TArgument>(this RenderTreeBuilder builder, string name, Action<TArgument>? value, IComponent receiver, bool where, [CallerLineNumber] int sequence = 0)
	{
		if (where && value is not null)
			builder.AddAttribute(sequence, name, EventCallback.Factory.Create(receiver, value));

		return builder;
	}

	public static RenderTreeBuilder SetEventCallbackIf<TArgument>(this RenderTreeBuilder builder, string name, Func<TArgument, Task>? value, IComponent receiver, bool where, [CallerLineNumber] int sequence = 0)
	{
		if (where && value is not null)
			builder.AddAttribute(sequence, name, EventCallback.Factory.Create(receiver, value));

		return builder;
	}

	public static RenderTreeBuilder SetUpdatesAttributeNameAnd(this RenderTreeBuilder builder, string updatesAttributeName)
	{
		builder.SetUpdatesAttributeName(updatesAttributeName);
		return builder;
	}

	public static RenderTreeBuilder AddKey(this RenderTreeBuilder builder, object? value)
	{
		builder.SetKey(value);
		return builder;
	}

	public static RenderTreeBuilder SetEventPreventDefaultAttribute(this RenderTreeBuilder builder, string eventName, bool value, [CallerLineNumber] int sequence = 0)
	{
		builder.AddEventPreventDefaultAttribute(sequence, eventName, value);
		return builder;
	}

	public static RenderTreeBuilder SetEventStopPropagationAttribute(this RenderTreeBuilder builder, string eventName, bool value, [CallerLineNumber] int sequence = 0)
	{
		builder.AddEventStopPropagationAttribute(sequence, eventName, value);
		return builder;
	}

	public static RenderTreeBuilder HtmlElement(this RenderTreeBuilder builder, string elementName, RenderFragment fragment, [CallerLineNumber] int sequence = 0)
	{
		builder.OpenElement(sequence, elementName);
		fragment(builder);
		builder.CloseElement();

		return builder;
	}

	public static RenderTreeBuilder HtmlElement(this RenderTreeBuilder builder, string elementName, [CallerLineNumber] int sequence = 0)
	{
		builder.OpenElement(sequence, elementName);
		builder.CloseElement();

		return builder;
	}

	public static RenderTreeBuilder RazorComponent<TComponent>(this RenderTreeBuilder builder, RenderFragment fragment, [CallerLineNumber] int sequence = 0) where TComponent : notnull, IComponent
	{
		builder.OpenComponent<TComponent>(sequence);
		fragment(builder);
		builder.CloseComponent();

		return builder;
	}

	public static RenderTreeBuilder RazorComponent<TComponent>(this RenderTreeBuilder builder, [CallerLineNumber] int sequence = 0) where TComponent : notnull, IComponent
	{
		builder.OpenComponent<TComponent>(sequence);
		builder.CloseComponent();

		return builder;
	}
}
