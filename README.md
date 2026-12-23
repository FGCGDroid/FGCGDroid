# FGCGDroid

平时折腾一些开发工具，主要给 DeepSeek Harness 写插件。

## 手上在写的几个

- **[blue](https://github.com/FGCGDroid/blue)** — CTF 蓝队防御用的模式。资产、告警、IOC、任务都存在本机 SQLite 里；隔离、封禁这类操作会先要求确认；结束后可以导出带哈希和签名的证据包。
- **[rea-workbench](https://github.com/FGCGDroid/rea-workbench)** — 逆向分析工作台。把分析过程拆成可检查的步骤，先留证据再下结论，自带 19 个技能和一组带权限检查的动作。
- **[dsh-craft-anything-mode](https://github.com/FGCGDroid/dsh-craft-anything-mode)** — 净室复刻模式，流程是 Study → Build → Check → Ready，中间有计划、规格、证据和检查点。
- **[dsh-forge](https://github.com/FGCGDroid/dsh-forge)** — 上面两个的合集，共用任务、证据、审批和审计这几层。

主要用 JavaScript / Node，也写过一点 Android / Kotlin。仓库基本是 MIT 协议。

这些插件都还不算成熟，更新比较勤，接口也可能变。有问题或者想加功能，直接到对应仓库开 issue 就行。

![GitHub Stats](https://github-readme-stats.vercel.app/api?username=FGCGDroid&show_icons=true&hide_border=true&theme=github_dark&bg_color=0D1117&title_color=58A6FF&text_color=C9D1D9&icon_color=58A6FF)

![Contribution Calendar](https://ghchart.rshah.org/58A6FF/FGCGDroid)
