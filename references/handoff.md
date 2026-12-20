# 开发视觉交接

<a id="bd-handoff-001"></a>
## BD-HANDOFF-001 · 品牌规则进入目标平台

- 触发：把已定的视觉决定交给开发：组件绑定与状态、平台配置、字体与资产映射、项目的 `brand/BRAND.md`，或验证目标平台的实际消费。
- 规则：按顺序执行，已有的部分直接沿用。
  1. 先读项目实际的主题入口、所引的适配文件、覆盖样式和一个消费组件，确定目标平台、语言、模式、组件与状态，以及是独立示例还是现有产品接入。只问会改变本次产物的缺项；不扩大到业务页面、导航或 API，改产品代码按 ui-constraints（Web）或 mobile-ui-constraints（原生）执行。
  2. 组件绑定：每个约定模式写一份「组件 → 属性 → 语义角色 → 来源」，项目已有的绑定优先于默认。主按钮底色与文字、行内链接、选中底色与内容、错误边框与提示、焦点分开绑定，当前同值也不合并。新 Web 项目用 `action.primary` / `text.onAction` 和 `text.link`；选中用 `surface.selected` 加实际前景（通常是 `text.primary`）；错误提示用 `feedback.error`；项目已有 `action.prominent` / `text.onProminent`、`action.link` 时沿用。以上路径都在 `semantic.color` 下。与默认不同的绑定只在 `specimen.json` 的 `components` 写一次，样例页、`check-tokens` 与文档共用这一份。shadcn 项目先看实际适配文件：`--primary` / `--primary-foreground`、`--accent` / `--accent-foreground` 映射到对应角色时直接用，`--destructive` 与错误角色核对，映射到别处时用语义变量。选中与错误另有非颜色线索，行内链接常显下划线。品牌字阶工具类以 `text-` 开头（如 `text-label`）时，shadcn 的 `cn()` 所用的 tailwind-merge 会把它当成文字颜色，与 `text-primary-foreground` 同用时只留后写的那个，字号或字色就丢了，所以在 `cn()` 的 tailwind-merge 配置里把这些类登记为字号。
  3. 参数要改时按 [BD-TOKEN-001](tokens.md#bd-token-001)。控件高度、内边距、圆角、字阶、图标沿用项目真实值，写进 `components` 的 `controlHeight`、`controlInline`、`fieldInline`、`radius`。传播图的固定画布字号不是界面尺度。缺正式标志源且本次需要时转 [BD-MASTER-001](assets.md#bd-master-001)。
  4. 状态：hover、focus、pressed、dragged 是以 currentColor 叠加、透明度读状态 token 的一层；disabled 用元素自身透明度；选中用选中色；焦点环用 outline 与 outline-offset，不用 box-shadow，因为 forced-colors 下 box-shadow 会消失。文本输入聚焦时只显示焦点环、不叠 focus 层，错误边框在聚焦时保留；`input`、`img` 等替换元素没有 `::after`，状态层放在外层元素上。Tailwind 项目的状态层在 `layer(base)`，组件上的 `outline-none`、`disabled:opacity-*` 会盖掉焦点环与禁用透明度，写法表写明删掉这些类。Web 的状态层 CSS 按[样例页规格](specimen-spec.md)附录 A，不逐个组件手写状态色。其他平台写原生单位、fallback、加载方式与资产路径。
  5. 字体按 [BD-TYPE-001](assets.md#bd-type-001)交付真实文件或合法取得入口与 fallback。资产映射记录文件、用途、背景、比例、最小尺寸与留白，引用现有母版，不为组件重画一套 Logo。
  6. 用交付文件搭最小的真实消费示例，演示约定的组件与状态，并说明触发方式。要组件样例页时写 `specimen.json` 与品牌片段，运行规格 §8 的渲染器与验收脚本，不手搭。本地模拟不等于业务功能已实现；现有产品只有完成集成与相应验证，才能声明已经接入。
- 产物：`BRAND.md`、生效的配置、字体与资产映射、约定的示例与验证记录。只要静态说明的委托只交映射与说明，运行验证标为未测。开发配置包用自己的逐文件清单；随包新增正式 Logo 或图像时再按 [BD-EXPORT-001](assets.md#bd-export-001)、[BD-DELIVERY-001](assets.md#bd-delivery-001)登记。
- 入口：`brand/BRAND.md` 是项目视觉的唯一阅读入口，手写，不放生成的数值。开头一屏够日常开发用，按下列顺序写：
  1. 视觉基调一两句，生效的 release 版本（尚无 release 时写所依据的选稿版本）。
  2. 接入：项目引用的那一个 token 文件 → `fonts/fonts.css` → `state-layer.css`（有材质时再接材质样式），以及产品里组件代码的路径。
  3. 第 2 步的组件绑定表，以及按界面或模式的例外（如官网与后台不同、暗色下链接另取色）。
  4. 写法表：按项目所引的适配文件，颜色、字阶、圆角、阴影、动效、图标各一行，写产品代码里的类名（如 `text-body`、`rounded-md`、`shadow-raised`、`duration-fast`），适配文件没输出的写 `var(--semantic-*)`；写明中文页面用哪个类名或变量取到含中文字体的栈（`font-sans` 只含西文字体时中文页面不用它）。圆角组声明连续圆角时写 `@supports (corner-shape: squircle)` 里半径乘 1.8 并加 `corner-shape: squircle`、状态层 `::after` 写 `corner-shape: inherit`；有材质时写哪些浮层用哪种材质，以及降低透明度、高对比或不支持 `backdrop-filter` 时回到实底。这两种写法与样例页「接入」节一致。有图表时加图表一行（[图表配色](token-charts.md)第 4 步）。
  5. 链接：样例页、资产与 release、上游快照与漂移检测、已知缺口，以及重建与检查命令。命令写成「在产品仓根目录执行 `node <visual-system 技能目录>/scripts/build-tokens.mjs brand`」与 `node <visual-system 技能目录>/scripts/check-tokens.mjs brand …`，占位原样保留，交付目录不是 `brand/` 时换成实际目录；禁止写本机绝对路径或指向其他仓库的相对路径。

  数值表留在 tokens 与样例页，检查结果留在 `qa/`，过程与历史留在工作记录。项目里已有旧交付的 `brand/DESIGN.md` 时，本次要改入口的规则或结构就把它改名为 `BRAND.md`；只为同步已变的数值改几行时就地改，不触发改名。改名时，仍有效的规则与例外归入上面五部分，不另留章节；旧正文里的数值表、检查结果与过程记录按上一句的去处移走或删除，删掉生成器写的 frontmatter 数值块，同步项目 `AGENTS.md`、`CLAUDE.md` 与 README 里的引用。
- 落位：在用户项目内交付时默认写入项目根 `brand/`，一个项目只放一个品牌，不设品牌名子目录；项目已约定其他目录或用户另行指定时从其约定，独立示例写入用户指定目录。已有 `brand/` 时原地更新受影响文件，不另建第二份。只建实际有产物的目录。

  | 路径 | 内容 |
  | --- | --- |
  | `BRAND.md` | 项目视觉入口（上文） |
  | `tokens.json`、`modes/` | 唯一参数源 |
  | `tokens.css`、`tokens.tailwind.css`、`tokens.shadcn.css`、`tokens.resolved*.json` | 生成文件；原生平台另放该平台的 token 或映射文件 |
  | `state-layer.css` | Web 状态层：附录 A 的 CSS，开头把 `--state-*`、`--focus-ring-*`、`--motion-*` 映射到 `tokens.css` 的变量；样例页与产品页面引用同一份 |
  | `fonts/fonts.css` | Web 字体的唯一入口，`@font-face` 族名与 tokens 的 fontFamily 一致；入口样式里紧跟 token 文件，`state-layer.css` 排在它之后 |
  | `fonts/`、`assets/`（图标在 `assets/icons/`） | 生效 release 之外的字体文件、图标、尚无 release 时的 Logo 与 favicon；release 里已有的文件直接引用，不复制 |
  | `specimen.json`、`specimen/`、`examples/` | 样例页配置、品牌片段与 `sampleCss`、交接示例；示例只读取 `brand/` 内的文件 |
  | `qa/`（样例页证据在 `qa/specimen/`） | 检查报告、浏览器截图与断言结果、漂移检测脚本 |
  | `upstream/<来源版本>/` | 只读的上游快照与 `MAPPING.md`（[上游导入](token-details.md#上游导入)） |
  | `releases/<version>/` | 正式资产 release；旧 release 原地保留 |
  | `working/` | 工作记录（[Logo 流程](flow-logo.md)的最小工作记录）和还没定稿那一版的过程稿；某版定稿后删掉它的过程稿，被替换的旧版本不放这里，也不在 `brand/` 其他位置另存副本 |
  | 仓库根 `promo/<slug>/` | 产品仓里不进 release 的临时物料（公告图、社媒图）；`BRAND.md` 写一行生效 release 里使用说明的路径，供做物料时读取 |

  品牌在独立仓维护时，各产品仓的 `brand/` 放品牌仓生效 release 的副本，按同一布局存放，`BRAND.md` 记录品牌仓与版本号；改值先改品牌仓，再整体替换副本。未经授权不发布、不删原件、不替换独立品牌仓。
- 验证：在声明的平台与版本下实际加载或导入，核对最终绑定值、真实字体与语言、资产比例与背景、文字可读性和承诺的状态；检查路径、单位、引用循环与 fallback 绑定。Web 按 [Web 消费验证](handoff-web.md)，原生或设计工具用其真实消费机制，不用 Web 截图代替。数据检查、配置生成、平台消费与目检按 [BD-QA-001](assets.md#bd-qa-001)分别记录，保留失败和未测项；上游或适配变化时更新受影响的配置与证据。
- 边界：平台未定时完成可独立确定的映射并列出具体缺项，不把待定平台记为通过；品牌有深色物料不等于产品已有暗色模式。声称 DTCG 等交换格式时记录实际规范版本、支持范围与目标工具的接入方式，格式有效、转换成功、目标工具可消费分别记结果。
