# token 实施细节

配合 [BD-TOKEN-001](tokens.md#bd-token-001)使用，只读本次用到的那一节。

## 上游导入

原参数文件是只读输入、又不能由 `tokens.json` 生成时（如品牌包里的旧格式参数文件），`tokens.json` 仍是产品内唯一的参数来源。原文件按原文件名放进 `brand/upstream/<来源版本>/`，`<来源版本>` 取上游品牌包自己的版本标识（如 `acme-brand-v2`），每个上游只留当前导入的一份。快照旁写 `MAPPING.md`：快照的 SHA-256 与字段对应表（原文件字段 → `tokens.json` 叶子）；`BRAND.md` 的链接部分只写快照目录和一条漂移检测命令；检测脚本放 `brand/qa/`，按对应表逐项比对，不一致时非零退出，只读取 `brand/` 内的文件。改值时先改上游品牌仓（改别人的仓先取得授权），再重新导入快照、删掉旧版本目录，按对应表更新 `tokens.json` 并重新生成。本次未迁入、仍由原文件维护的参数（如最小深度下的固定画布参数）在 `BRAND.md` 写明出处；完整深度时迁入 `typographyDisplay` 等对应位置。

## 字阶与中文混排

`semantic.typography` 是产品界面阅读字阶，`semantic.typographyDisplay` 是固定画布展示字阶，展示字阶不直接当界面字号用。两组共用字体族、`primitive.fontWeight` 字重集合、颜色角色和 `meta.notUsed`；每档显式写 fontFamily、fontSize、fontWeight、lineHeight、letterSpacing。字体按 [BD-TYPE-001](assets.md#bd-type-001)取得真实文件与许可，fallback 写进字体族列表。

项目语言含中文时写 `meta.languages`，并在会出现中文的字阶上用 `langOverrides.zh` 指定中文字体族、行高与字距。叶子级覆盖会整体替换分组级覆盖，代码等不应换字体的档要写自己的覆盖。基础字体族让品牌拉丁字体在前；中文覆盖让中文字体在前，使中文标点按中文字宽渲染。中文句中的拉丁字母要保持品牌字体时，在 `@font-face` 用 `unicode-range` 把品牌拉丁字体限制在拉丁范围并排除中西共用的标点（“”‘’…—·），再把它放在中文字体之前。消费方在带 `lang` 的元素上重新应用字阶属性（如 `[lang] { font-family: var(…) }`），只在 body 设一次时，内层其他语言的区块会沿用已计算的中文字体栈。在浏览器里看实际渲染的字形和中西混排的行。

## 颜色角色与状态层

完整深度的颜色角色覆盖文字主/次/弱、四层表面、强调及其上文字、选中高亮、分隔线和成功/警告/错误；暗色中层级越高表面越亮。弱文字仍是可读文字，同样按 4.5:1。状态层给 hover、focus、pressed、dragged、disabled 的 0..1 透明度，焦点环给宽度、偏移与颜色；Web 的状态层 CSS 按[样例页规格](specimen-spec.md)附录 A。规格 §2 与满深度示例里的透明度（hover 0.08、pressed 0.10 等）是起点，不是定值；某个模式要自己的透明度时，在 `primitive.opacity` 另设一档（如 `hoverDark`），在 `modes/<mode>.json` 把 `semantic.state.*.opacity` 指向它。

承载状态层的表面有三类：主按钮（层色是按钮上的文字色，叠在按钮底色上），以及默认与抬升表面上的强调色文字控件和正文色文字控件（层色是文字自身的颜色）。每个模式里这些表面都要同时满足：叠加 hover、focus、pressed 层后文字仍 ≥ 4.5:1；默认与 hover 叠加后的颜色 ΔE00 ≥ 2；hover 与 pressed 叠加后的颜色 ΔE00 ≥ 3。ΔE00 按浏览器实际绘制计算（透明度量化为 round(α×255)/255，再按 8 位 sRGB 合成），以 `check-tokens` 报告里的 `state_distinct` 为准。完整深度强制全部表面；最小深度只强制主按钮，其余表面记为提示，交付实际用到的控件在浏览器里核对。

达不到时直接调，不先问用户：先在保住 4.5:1 的前提下按模式调透明度；只调透明度不够时，为该表面派生交互色，即与原色同色相、另取明度的新 primitive，让对应角色指向它。品牌主色的 primitive 与已批准资产里的色值不改。调过的透明度与交互色写 `confidence: derived`，`$description` 写两条实测 ΔE00 与最低叠加对比度。改色后仍达不到时，在 `BRAND.md` 记下缺口（表面、模式、实测 ΔE00），问用户是否回品牌侧调整。

## 宣传物料共用参数

宣传物料用 [tokens-to-brand-json](../scripts/tokens-to-brand-json.mjs)从同一 tokens 生成应用库的 `brand.json`，映射展示字阶，不另维护颜色、字重、行高与字距。字体栈取自 tokens（物料语言对应的 `langOverrides` 生效），映射文件只给栈中每个字体族的文件、许可证与字重范围；限定在拉丁范围的品牌字体写 `unicode_range`。
