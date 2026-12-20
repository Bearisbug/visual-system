# 设计系统

<a id="bd-token-001"></a>
## BD-TOKEN-001 · 设计系统 token

- 触发：交付设计 tokens 或设计系统，宣传物料与产品界面要共用参数，开发交接需要参数文件，或要生成组件样例页。只要一张色阶表时用 [BD-SCALE-001](scales.md#bd-scale-001)。
- 规则：以已确认的品牌选择为来源，建立唯一参数源。
  1. 定深度并写进 `BRAND.md`。委托要求设计系统或完整 tokens、要用组件样例页验收或导入设计工具、要求宣传物料与前端共用参数时，按完整深度；其余情况（交接包自带的组件状态示例、少量组件、把品牌接入现有页面）按最小深度，只建立本次用到的模式与角色。改已有 tokens 时沿用原深度。
  2. 唯一来源是 `tokens.json`，格式为 `design-extract/profile-2`，定义见 [tokens-schema.md](../vendor/theme-extract/references/tokens-schema.md) §10；要看写法时查[满深度示例](../vendor/theme-extract/references/profile2-example/tokens.json)里相关的子树，示例的 `dataViz` 写法不照搬，图表按第 6 步。暗色等模式写在 `modes/<mode>.json`，只改 semantic 层的引用。品牌已有其他格式的参数文件时，能由 `tokens.json` 生成的改为生成；只读、不能生成的按 [上游导入](token-details.md#上游导入)处理。不手工同步两份色值。
  3. 两种深度都在 `meta.roles` 声明全部固定角色：映射到叶子，或写 `{status, reason}`。`state.*` 与 `focusRing.*` 不标 missing：用到时按平台惯例取值并写 `inferred`，用不到时标 notApplicable 并写理由。完整深度还要声明 `meta.categories` 的全部 14 个类别，每类为 present、notApplicable 或 missing，后两者写理由；notApplicable 只用于 typographyDisplay、breakpoint、zIndex、material、dataViz。不为凑满类别编造图标、展示字阶、效果或图表。
  4. 每个值写来源：继承品牌既有参数（选稿、手册、已定字体与色板）写 `confidence: measured`；本轮决定写 `derived`，在 `$description` 写理由；采用平台惯例写 `inferred`，在 `provenance` 写出处。既没有品牌依据、也不能从已知品牌选择合理推出的类别标 missing。
  5. 按深度定义[色阶与角色](scales.md#bd-scale-001)、界面字阶、间距、圆角、层级、布局、动效与焦点；`meta.notUsed` 列出本系统不用的手法，能用 CSS 属性或值匹配的写 `css`。字阶分组与中文混排、颜色角色与状态层、间距与动效默认值、宣传物料共用参数按 [token-details.md](token-details.md) 对应一节；界面图标按 [BD-ICON-001](#bd-icon-001)。
  6. 图表配色按需建立：已有 `dataViz` 时保留并按 [图表配色](token-charts.md)核对；用户要图表配色或本次交付的界面有图表时按该文件建立；其余情况完整深度把 `dataViz` 标 notApplicable，理由写本次范围不含图表。
  7. 生成：`node <skill>/scripts/build-tokens.mjs <dir>` 用内置 vendor 生成器写出 `tokens.css`、`tokens.tailwind.css`、`tokens.shadcn.css` 与 resolved 快照，删掉当前 tokens 不再产出的旧快照，不碰其他文件。禁止手改生成文件，改值时改 `tokens.json` 或 `modes/` 后重新生成。生成器与检查器留在本技能内，产品仓不复制。三份 CSS 项目只引实际用的那一份；用 shadcn 时核对适配文件里缺角色的回退映射，与预期不同的写进 `BRAND.md` 的例外。
- 产物：`tokens.json`、`modes/*.json`、生成的 CSS 与快照、`check-tokens` 报告；项目入口 `BRAND.md` 与文件位置按 [BD-HANDOFF-001](handoff.md#bd-handoff-001)。
- 验证：运行 `node <skill>/scripts/check-tokens.mjs <dir> --out <报告>`，交付了 CSS 或 HTML 时加 `--lint <文件>`。它检查生成文件与当前 tokens 逐字节一致、固定角色与类别声明、模式覆盖、每个模式的角色对比度矩阵与状态层区分度、色阶配对、`specimen.json` 里的组件绑定、有图表时的系列区分度，以及 notUsed lint。失败时改源文件后重新生成，不放宽阈值。机械通过只证明结构与数值；字阶层次、表面层级和状态是否可分，在真实浏览器里用样例页或交接示例核对。要组件样例页时按[样例页规格](specimen-spec.md) §8 写 `specimen.json` 并运行渲染器与验收脚本，不手搭；只要一张查色表时给渲染器加 `--compact`，在每个模式下看 `examples/foundations.html`。快照不能证明真实字体加载或平台接入。
- 边界：profile-2 源文件用裸数值，不是标准 DTCG 文件，不对外宣称 DTCG 兼容；需要交换时提供 resolved 快照，或另做转换并在目标工具里验证。profile-2 的格式缺陷回上游 theme-extract 修复后重新 vendor，不在本技能内改副本。

<a id="bd-icon-001"></a>
## BD-ICON-001 · 图标集

- 触发：设计系统、开发交接或组件示例需要界面图标。
- 规则：默认选用一套开源图标集，不自绘。按许可证（允许商用与再分发）、线性或面性、端点与转角是否与品牌几何一致筛选，只用一套，不混用。描边粗细与正文字重匹配：在 16、20、24 三档与同字号正文同排比较，笔画视觉粗细接近字干。尺寸档写进 tokens（如 `semantic.icon.size.*`）；线性图标集另写描边粗细（如 `semantic.icon.stroke`），面性或可变字重图标集记录所用字重或光学尺寸。描边默认用图标网格单位，与 SVG 的 `stroke-width`、lucide 的 `strokeWidth` 同义，随图标尺寸缩放。图标颜色跟随文字的 currentColor。按钮与列表中图标与文字的间距取 `space.withinGroup` 角色，图标盒与行高同高并垂直居中。只有用户要求，或所选集缺少关键图标时才自绘，自绘沿用该集的网格与描边。图标要表现开/关、展开/折叠这类成对状态时按[功能图标状态预设](../libraries/prompts/INDEX.md#icon-states)。
- 产物：图标集名称、版本、来源 URL 与许可证文件；本项目用到的原始 SVG 复制到 `brand/assets/icons/`，保留原文件名与路径数据；原文件未声明颜色时，只允许在根元素补 `fill` 或 `stroke` 为 currentColor，来源记录写明上游 SHA、修改后 SHA 与修改内容；tokens 中的尺寸与描边；`BRAND.md` 写法表里的图标一行：集名、尺寸档、描边的单位与网格，以及按产品的图标实现写的接线（例如 lucide-react 用 `LucideProvider` 设 `strokeWidth`，复制进来的 SVG 文件 `stroke-width` 等于 token）。取不到图标集时如实记录，不以占位图形冒充。
- 验证：每个 SVG 可解析，不含位图、脚本与外部引用，显示颜色跟随 currentColor（根元素属性或使用方 CSS 均可）；许可证文件真实存在并与版本对应。在浏览器按三档尺寸与正文同排截图，目检粗细与对齐。接入产品后，在产品页面上量一个图标的描边（如读渲染后 SVG 的 `stroke-width`），与 `BRAND.md` 写的值一致。
- 边界：Logo 与辅助图形不是图标，分别按 [BD-MASTER-001](assets.md#bd-master-001)与 [BD-SYSTEM-001](brand-language.md#bd-system-001)处理；具体选用哪套图标集由品牌任务决定，不写进本技能。
