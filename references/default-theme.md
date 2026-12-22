# 默认主题

<a id="bd-theme-001"></a>
## BD-THEME-001 · 没指定视觉系统时用 Default Theme

- 触发：项目要做界面，但仓库里没有 `brand/`、主题包、视觉 DESIGN.md，也没有成型的界面，用户没说要新的视觉系统、没点名别的组件库、主题或参考物；或用户说「用默认主题」「default theme」「用我们那套 affectUI」。
- 规则：直接用 [Default Theme](../libraries/themes/default/BRAND.md)，不问用户选哪种风格，也不另给候选。它是按项目 `brand/` 布局做好的一整份：affectUI Clean 的外观、gray 加九个色相的亮暗色阶、shadcn 与 Tailwind 适配、状态层、图标、交互默认做法。
  1. 复制：在项目根目录执行 `cp -R <visual-system 技能目录>/libraries/themes/default brand`。`brand/` 已存在且只有 Logo 等资产、没有 tokens 时，用 `cp -Rn <visual-system 技能目录>/libraries/themes/default/ brand/` 只补缺的文件，再把原有资产写进 `BRAND.md`；已有 tokens 时那就是项目的视觉系统，不套默认主题。
  2. 署名：`BRAND.md` 的标题、`tokens.json` 的 `meta.app`、`specimen.json` 的 `brand` 和 `hero` 里的眉题、标题、标语换成项目自己的，`BRAND.md` 里「依据：Default Theme <版本>」保留，以后据此比对升级。生成文件带着项目名，改完按 `BRAND.md`「重建与检查」跑一遍。
  3. 接入：按 `brand/BRAND.md`「接入」写入口样式与首屏脚本，产品代码按 ui-constraints（Web）或 mobile-ui-constraints（原生）执行。
  4. 品牌色：用户给了品牌色才加，执行 `node <visual-system 技能目录>/scripts/add-scale.mjs brand brand '#RRGGBB' --primary`；没给就保持黑白主操作，不代选颜色。
  5. 之后的改动只落在项目的 `brand/`。项目长出自己的方向时在同一份上改，不另建第二套。
- 产物：项目根 `brand/`、生效的接入，以及交付说明里的一句话：用了 Default Theme 哪一版、想换风格时说一声即可。
- 验证：入口样式里没有模板留下的第二套颜色变量；浏览器里 `<html>` 有 `lang` 与 `data-theme`，亮暗两种模式下主按钮底色都等于 `--semantic-color-action-primary`；改过 tokens 时 `check-tokens` 通过。
- 边界：已有界面的产品沿用现有样式，用户要求改版并同意后才换成默认主题。官网与宣传页可以用它的 token，构图与视觉方向仍按任务要求。Logo、品牌手册、宣传图、视频和单文件阅读文档不适用。
