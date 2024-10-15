<div align="center"><h1 align="center">YiAbpMasaBlazorAdmin</h1></div>
<div align="center"><h3 align="center">前后端分离架构，开箱即用，紧随前沿技术</h3></div>

<div align="center">

![今日诗词](https://v2.jinrishici.com/one.svg?font-size=20&spacing=2&color=Chocolate)
</div>

### 🍟 概述

* 基于.NET 8实现的通用权限管理平台（RBAC模式）。前后端分离模式，开箱即用。
* 后端基于大佬 https://gitee.com/ccnetcore/Yi。
* 代码量少、通俗易懂、功能强大、易扩展，轻松开发从现在开始！

```
如果对您有帮助，您可以点右上角 “Star” 收藏一下 ，获取第一时间更新，谢谢！
```

### 😎 原始版本（基于SqlSugar）

【Yi框架】

- 👉 原始版本：[https://gitee.com/ccnetcore/Yi](https://gitee.com/ccnetcore/Yi)

### ⚡ 更新日志

- 提交基本功能框架代码

### 🍄 快速启动

需要安装：.NET 8.0.2 SDK、.NET 9.0.100-rc.2 SDK、VS2022（最新版）

* 启动：打开src/Admin.NET.sln解决方案，直接运行即可启动（数据库默认SQLite）
* 访问：Admin.NET.Web.Hybrid 的appsettings中配置ExecuteMode。默认ServerWasm，即使用Server预加载wasm
* API：`https://localhost:9000`
* APP：Admin.NET.Web.Hybrid中配置端口，默认https://localhost:7275/ （默认为Server模式）
* 注意：前后端分离模式，必须同时启动Admin.NET.Web.Entry(api)、Admin.NET.Web.Hybrid(app host) 2个项目
<table>
    <tr>
        <td><img src="https://gitee.com/devhxj/admin.net.blazor/raw/dev-EnjoyBlazor/doc/img/0.png"/></td>
    </tr>
</table>

### 🏀 分层说明
```
├─Admin.NET.Application             ->业务应用层，在此写您具体业务代码
├─Admin.NET.Const                   ->系统静态变量定义，包括前后端共用的 枚举，辅助方法等（从原Admin.NET.Application分离出来）
├─Admin.NET.Dto                     ->前后端共用的DTO（从原Admin.NET.Application分离出来）
├─Admin.NET.Core                    ->框架核心层
├─Admin.NET.Database.Migrations     ->架构维护层，主要存放迁移中间文件
├─Admin.NET.EntityFramework.Core    ->EF Core配置层，主要配置数据库及相关
├─App
├─├─Admin.NET.Web.Core              ->Webapi核心层，主要是服务注册及鉴权
├─├─Admin.NET.Web.Entry             ->Webapi入口层/启动层，可任意更换
├─├─Admin.NET.Web.Wasm              ->wasm客户端
├─├─Admin.NET.Web.Hybrid            ->host客户端（同时支撑wasm、server）
├─├─Admin.NET.Web.Monitor           ->OpenTelemetry的简单expoter实现，试验，后期会重构
├─├─Admin.NET.Web.Shared            ->Web业务层，Server/Wasm共用
├─├─├─Auth                          ->基于Token的验证实现封装
├─├─├─Components                    ->自定义组件封装
├─├─├─Misc                          ->杂项工具类
├─├─├─Pages                         ->业务页面
├─├─├─Locales                       ->多语言
├─├─├─Service                       ->业务服务
├─├─├─├─HttpApi                     ->基于WebApiClientCore的client定义
├─├─├─├─Interface                         ->业务服务接口定义
├─├─├─├─System                      ->业务服务实现
├─├─├─Shared                        ->母版页和通用组件
├─├─├─├─Global                      ->通用组件（登录、登出、token、init等）
├─├─├─wwwroot                       ->样式及资源
├─Blazor
├─├─Enjoy.blazor                    ->自定义封装组件库，基于BootstrapBlazor组件库标准，后期会重构
├─├─Enjoy.Blazor.SourceGenerator    ->自定义代码生成器

注：
* Admin.NET.Web.Shared、Enjoy.blazor  使用BuildBundlerMinifier主动打包Components文件夹下的js和css。
* Admin.NET.Dto 中集成ValueInjecter
```


### 📖 帮助文档

👉前端文档：
* 前端MASA.Blazor组件库文档 [https://www.masastack.com/blazor](https://www.masastack.com/blazor)
* [Blazor官方文档](https://docs.microsoft.com/zh-cn/aspnet/core/blazor/?WT.mc_id=DT-MVP-5004174)
* [使用Blazor WebAssembly和Visual Studio Code生成Web应用](https://docs.microsoft.com/zh-cn/learn/modules/build-blazor-webassembly-visual-studio-code/?WT.mc_id=DT-MVP-5004174)
* [什么是Blazor ](https://docs.microsoft.com/zh-cn/learn/modules/build-blazor-webassembly-visual-studio-code/2-understand-blazor-webassembly?WT.mc_id=DT-MVP-5004174)
* [Blazor练习-配置开发环境](https://docs.microsoft.com/zh-cn/learn/modules/build-blazor-webassembly-visual-studio-code/3-exercise-configure-enviromnent?WT.mc_id=DT-MVP-5004174)
* [Blazor组件](https://docs.microsoft.com/zh-cn/learn/modules/build-blazor-webassembly-visual-studio-code/4-blazor-components?WT.mc_id=DT-MVP-5004174)
* [Blazor练习-添加组件](https://docs.microsoft.com/zh-cn/learn/modules/build-blazor-webassembly-visual-studio-code/5-exercise-add-component?WT.mc_id=DT-MVP-5004174)
* [Blazor-数据绑定和事件](https://docs.microsoft.com/zh-cn/learn/modules/build-blazor-webassembly-visual-studio-code/6-csharp-razor-binding?WT.mc_id=DT-MVP-5004174)
* [Blazor练习-数据绑定和事件](https://docs.microsoft.com/zh-cn/learn/modules/build-blazor-webassembly-visual-studio-code/7-exercise-razor-binding?WT.mc_id=DT-MVP-5004174)
* [Blazor总结](https://docs.microsoft.com/zh-cn/learn/modules/build-blazor-webassembly-visual-studio-code/8-summary?WT.mc_id=DT-MVP-5004174)


### 🍎 效果图

<table>
    <tr>
        <td><img src="https://gitee.com/devhxj/admin.net.blazor/raw/dev-EnjoyBlazor/doc/img/1.png"/></td>
        <td><img src="https://gitee.com/devhxj/admin.net.blazor/raw/dev-EnjoyBlazor/doc/img/2.png"/></td>
    </tr>
    <tr>
        <td><img src="https://gitee.com/devhxj/admin.net.blazor/raw/dev-EnjoyBlazor/doc/img/3.png"/></td>
        <td><img src="https://gitee.com/devhxj/admin.net.blazor/raw/dev-EnjoyBlazor/doc/img/4.png"/></td>
    </tr>
</table>

### 🍖 详细功能

*  功能复刻Yi.Admin，具体请参考：  [https://gitee.com/ccnetcore/Yi](https://gitee.com/ccnetcore/Yi)
1. 完善中。

### ⚡ 近期计划

- [x] Yi.Admin.RBAC 前端功能实现
- [ ] 国际化与本地化
- [ ] 框架重构，完善测试及文档
- [ ] 集成 SimpleIdServer
- [ ] 集成 CCFlow

### 🥦 补充说明
* 基于.NET 8平台 Abp.vNext 开发框架与Blazor相结合，实时跟随基架升级而升级！
* 基于 Yi框架(SqlSugar版本) 
* 基于 MASAStack 的企业级组件库MASA.Blazor
* 基于 ABP Framework，实现模块化开发
* 持续集百家所长，完善与丰富本框架基础设施，为.NET生态增加一种选择！

### 💐 特别鸣谢
- 👉 Abp.vNext：  [https://abp.io/docs/latest/](https://abp.io/docs/latest/)
- 👉 Yi.Admin：  [https://gitee.com/ccnetcore/Yi](https://gitee.com/ccnetcore/Yi)
- 👉 MASA.Blazor：  [https://www.masastack.com/blazor]
- 👉 SimpleIdServer：  [https://simpleidserver.com/]

如果对您有帮助，您可以点 "Star" 支持一下，这样才有持续下去的动力，谢谢！！！