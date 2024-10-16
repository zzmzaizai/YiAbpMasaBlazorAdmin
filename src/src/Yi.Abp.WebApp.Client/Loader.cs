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
__yiAbpAppLoader = {{
	name: '{name}',
	ver: '{Settings.Ver}',
	loading:function(){{
		const dark = 'theme--dark'
			,light = 'theme--light'
			,styleName = '{name}-loader-style'
			,templateName = '{name}-loader-template'
			,themeMedia = window.matchMedia('(prefers-color-scheme: dark)')
			,dir = localStorage.getItem('{name}-dir')
			,lang = localStorage.getItem('{name}-lang')
			,theme = localStorage.getItem('{name}-theme')
			,ver = localStorage.getItem('{name}-ver')
			,_dir = '{Settings.Dir}'
			,_lang = '{Settings.Lang}'
			,_colorScheme = '{Settings.ColorScheme}'
			,_ver = '{Settings.Ver}';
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
				transition: opacity .5s linear;
				z-index: 9999;
				display: flex;
				flex-flow: column;
				justify-content: center;
				align-items: center;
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
			}}
			@keyframes {name}-rotate{{
				0% {{width: 64px;height: 64px;transform: rotate(0deg)}}
				50% {{width: 30px;height: 30px;transform: rotate(180deg)}}
				100% {{width: 64px;height: 64px;transform: rotate(360deg)}}
			}}
			body.theme--dark #{name}-loader{{color-scheme: dark;background-color: black;}}
			@media (prefers-color-scheme: dark) {{body:not(.theme--light) #{name}-loader{{color-scheme: dark;background-color: black;}}}}`;
		
			document.head.insertAdjacentElement('beforeend', style);
		}}
		if (lang)
			document.documentElement.lang = lang;
		else if(_lang){{
			document.documentElement.lang = _lang;
			localStorage.setItem('{name}-lang',_lang);
		}}
		if (dir === 'rtl'|| dir === 'ltr')
			document.documentElement.dir = dir;
		else if(_dir === 'rtl'|| _dir === 'ltr'){{
			document.documentElement.dir = _dir;
			localStorage.setItem('{name}-dir',_dir);
		}}
		document.body.classList.remove(light);
		document.body.classList.remove(dark);
		if (theme)
			document.body.classList.add(theme);
		else if(_colorScheme === 'dark'|| _colorScheme === 'light'){{
			const _theme = _colorScheme === 'dark'? dark: light;
			localStorage.setItem('{name}-theme',_theme);
		}}
		else {{
			if (themeMedia.matches)
				document.body.classList.add(dark);
			else 
				document.body.classList.add(light);
		}}
		themeMedia.addListener(e => {{
			if (localStorage.getItem('{name}-theme'))
				return;
			document.body.classList.remove(light);
			document.body.classList.remove(dark);
			if (e.matches)
				document.body.classList.add(dark);
			else 
				document.body.classList.add(light);
		}});

		if(!ver|| _ver !== '{Settings.Ver}'){{
			localStorage.setItem('{name}-ver',_ver);
			const template = document.getElementById(templateName);
			template.after(template.content.cloneNode(true));
		}}
	}},
	dirLangIsDark: function(){{
		const theme = localStorage.getItem('{name}-theme');
		return {{
			dir:localStorage.getItem('{name}-dir'), 
			lang:localStorage.getItem('{name}-lang'), 
			isDark:(theme && theme === 'theme--dark')||(!theme && window.matchMedia('(prefers-color-scheme: dark)').matches)
		}};
	}},
	loaded: function(){{
		const loader = document.getElementById('{name}-loader');
		if (loader)loader.remove();
	}}
}};
__yiAbpAppLoader.loading();"));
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
