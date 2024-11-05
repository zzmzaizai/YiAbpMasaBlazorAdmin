using Microsoft.AspNetCore.Components.Rendering;
using Microsoft.AspNetCore.Components;
using System.Diagnostics.CodeAnalysis;
using System.Reflection.Metadata;

namespace Yi.Abp.WebApp.Client;

/// <summary>
/// Customizable first load animation through ChildContent.
/// The animation will automatically close after the loading of component resources is completed.
/// </summary>
public sealed class Loader : IComponent
{
	private RenderHandle _renderHandle;

    [Parameter]
    public RenderFragment? ChildContent { get; init; }

	[Inject]
	[NotNull]
	private AppPublicSettings? Settings { get; init; }

	private void BuildRenderTree(RenderTreeBuilder builder)
	{
		var name = Settings.Name.ToLowerInvariant();
		builder.OpenElement(0, "template");
		builder.AddAttribute(1, "id", $"{name}-loader-template");
		builder.AddContent(2, new RenderFragment(x =>
		{
			x.OpenElement(3, "div");
			x.AddAttribute(4, "id", $"{name}-loader");
			if (ChildContent is null)
				x.AddContent(5, new MarkupString($"<div class='{name}-content'></div>"));
			else
				x.AddContent(6, ChildContent);
			x.CloseElement();
		}));
		builder.CloseElement();
		builder.OpenElement(7, "script");
		builder.AddAttribute(8, "type", "text/javascript");
		builder.AddContent(9, new MarkupString(@$"
console.info(`${{new Date().toLocaleString()}}:loader start`)
YiAbpWebApp = {{
	name: '{name}',
	ver: '{Settings.Ver}',
	setting:function(){{
		try {{
			const json = localStorage.getItem('{name}-setting');
			return json ? JSON.parse(json) : {{}};
		}} catch (e) {{
			return {{}};
		}}
	}},
	loading:function(){{
		const dark = 'theme--dark'
			,light = 'theme--light'
			,styleName = '{name}-loader-style'
			,templateName = '{name}-loader-template'
			,themeMedia = window.matchMedia('(prefers-color-scheme: dark)')
			,client = YiAbpWebApp.setting()
			,server = {{dir:'{Settings.Dir}',lang:'{Settings.Lang}',colorScheme:'{Settings.ColorScheme}',ver:'{Settings.Ver}'}};

		if (!document.head.querySelector(styleName)){{
			const style = document.createElement('style');
			style.id = styleName;
			style.type = 'text/css';
			style.innerHTML = `
			#{name}-loader{{
				position: fixed;
				top: 0;
				left: 0;
				right: 0;
				bottom: 0;		
				opacity: 1;
				transition: opacity 1s ease-in-out;
				z-index: 9999;
				display: flex;
				flex-flow: column;
				justify-content: center;
				align-items: center;
				transform: translateZ(0);
			}}
			.{name}-content{{
				width: 64px;
				height: 64px;
				position: relative;
				background-image: linear-gradient(#FFF 16px, transparent 0) ,linear-gradient(#FF3D00 16px, transparent 0) ,linear-gradient(#FF3D00 16px, transparent 0) ,linear-gradient(#FFF 16px, transparent 0);
				background-repeat: no-repeat;
				background-size: 16px 16px;
				background-position: left top , left bottom , right top , right bottom;
				animation: {name}-rotate 1s linear infinite;
				transform: translateZ(0);
			}}
			@keyframes {name}-rotate{{
				0% {{transform: rotate(0deg) scale(1)}}
				50% {{transform: rotate(180deg) scale(0.3)}}
				100% {{transform: rotate(360deg) scale(1)}}
			}}
			body.theme--dark #{name}-loader{{color-scheme: dark;background-color: black;}}
			@media (prefers-color-scheme: dark) {{body:not(.theme--light) #{name}-loader{{color-scheme: dark;background-color: black;}}}}`;
		
			document.head.insertAdjacentElement('beforeend', style);
		}}
		if (client.lang)
			document.documentElement.lang = client.lang;
		else if(server.lang){{
			document.documentElement.lang = server.lang;
			client.lang = server.lang;
		}}
		if (client.dir === 'rtl'|| client.dir === 'ltr')
			document.documentElement.dir = client.dir;
		else if(server.dir === 'rtl'|| server.dir === 'ltr'){{
			document.documentElement.dir = server.dir;
			client.dir = server.dir;
		}}

		document.body.classList.remove(light);
		document.body.classList.remove(dark);
		if (client.colorScheme=== 'dark'|| client.colorScheme === 'light')
			document.body.classList.add(`theme--${{client.colorScheme}}`);
		else if(server.colorScheme === 'dark'|| server.colorScheme === 'light'){{
			document.body.classList.add(`theme--${{server.colorScheme}}`);
			client.colorScheme = server.colorScheme;
		}}
		else if (themeMedia.matches)
			document.body.classList.add(dark);
		else 
			document.body.classList.add(light);

		themeMedia.addListener(e => {{
			const v = YiAbpWebApp.setting()
			if (!v.colorScheme)
				return;
			document.body.classList.remove(light);
			document.body.classList.remove(dark);
			if (e.matches)
				document.body.classList.add(dark);
			else 
				document.body.classList.add(light);
		}});

		localStorage.setItem('{name}-setting',JSON.stringify(client));
		const template = document.getElementById(templateName);
		template.after(template.content.cloneNode(true));
	}},
	dirLangIsDark: function(){{
		const v = YiAbpWebApp.setting();
	    const isDark = !v.colorScheme && window.matchMedia('(prefers-color-scheme: dark)').matches;
		return {{
			dir:v.dir, 
			lang:v.lang, 
			isDark:(v.colorScheme === 'dark')||(!v.colorScheme && window.matchMedia('(prefers-color-scheme: dark)').matches)
		}};
	}},
	loaded: function(){{
		const loader = document.getElementById('{name}-loader');
		if (loader){{
			loader.addEventListener('transitionend', e=>e.target.remove());
			loader.style.opacity= 0;
		}}
	}}
}};
YiAbpWebApp.loading();"));
		builder.CloseElement();
	}

	public void Attach(RenderHandle renderHandle)
	{
		if (_renderHandle.IsInitialized)
		{
			throw new InvalidOperationException("The render handle is already set. Cannot initialize a ComponentBase more than once.");
		}

		_renderHandle = renderHandle;
	}

	public Task SetParametersAsync(ParameterView parameters)
	{
		parameters.SetParameterProperties(this);
		_renderHandle.Render(BuildRenderTree);
		return Task.CompletedTask;
	}
}
