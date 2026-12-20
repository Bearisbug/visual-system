# 品牌 Prompt 模式

按本次变量选择模式。以下为通用自然语言模板，使用前填入真实名称、用途和约束；工具专用参数以当前接口为准。行为要求分别由 [BD-CONCEPT-001](../../references/direction.md#bd-concept-001)、[BD-EDIT-001](../../references/direction.md#bd-edit-001)与 [BD-MATERIAL-001](../../references/direction.md#bd-material-001)定义。应用图标、界面图标的成对状态和装饰插图的深色版用文末「预设」。

| 模式 | 填写内容 | 参考角色 |
| --- | --- | --- |
| 新构思 | 品牌/受众/用途；一个核心动作；标志类型；形状关系；输出与比较尺寸 | 仅借构思关系或形状语法，主体结构重新设计 |
| 轮廓细化 | 已选稿 ID；具体部位与可观察缺陷；允许修改项；保持项 | 已选自有稿为轮廓依据 |
| 材质/配色 | 已选母版；表面、反射、光照、配色变量；目标画幅与背景 | 母版控制形状，风格图控制表现 |
| 字标 | 准确拼写、语言、字形角色、改字位置、阅读宽度 | 外部字样仅提供字形关系，真实字体另行选择 |
| 应用展示 | 权威母版、颜色/字体、真实用途和内容、输出尺寸 | 应用参考只控制布局，标志来源固定 |

## 提交结构

```text
Task mode: {{mode}}
Brand and purpose: {{actual brief}}
Concept or selected artwork: {{new construction idea OR exact own-brand version}}
References: {{each input path with its single stated role}}
Change: {{permitted variables and observable target}}
Keep: {{accepted geometry, parts, wording and other decisions}}
Output: {{actual use, canvas/background and comparison sizes}}
Review focus: {{what must be compared with the input after generation}}
```

只保留适用字段。提交后保存实际完整文本、实际工具、输入文件与输出版本；根据结果记录失败和修正。没有运行的模板写明未执行。具体视觉语法从命中的风格包 `PROMPTS.md` 取用，不把不同工具的负面提示或参考图参数混在通用模板中。

## 预设

三组预设按场景调用：要求部分可以直接写进提示词，提示词骨架只保留适用字段。品牌 `meta.notUsed` 或标志使用规则禁止的手法（如渐变、裁切标志），预设里写了也不用。三组都还没有在本技能里实测出图；用后照上文保存实际文本、工具与输出。

<a id="app-icon"></a>
### 应用图标

用于给已定标志或品牌主体做 App 图标（iOS、Android、桌面），或改现有图标。填写主体、底色、目标平台和要交的外观：iOS 有默认、深色、透明、着色四种外观；Android 自适应图标交前景、背景、单色三层，深色主屏上的主题图标由单色层生成，没有单独的深色版。

1. 图标负责在主屏上被认出并点开，不等于整套品牌：可以比标志更立体、更有角色感，主体仍取自已定母版或本次构思。
2. 只有一个主体。有多个元素时让一个明显最大，其余元素与它成组、成队，有看得出的关系。
3. 主体可以不居中：把圆角矩形当成一扇窗，让主体从一角露出大半。改构图后在最小尺寸确认仍认得出。
4. 细节保留到最小尺寸下主体仍清楚为止，不为简化删掉识别部件。
5. 主体用线性或径向渐变塑形，少用高光和阴影笔触；不加内发光、内阴影，拟物方向除外。前景图形边缘清晰，不羽化。
6. 底用纯色或线性渐变：同一色相取两个亮度，或相邻的两个鲜亮色相；不加弥散光和材质，不在底上画凹洞。
7. 提亮时往相邻的更亮色相走，只加白会发灰；投影用比底色更饱和、更纯的一档同色系（浅粉配红、黄配橙），不掺黑。浅色图标也带一点颜色，少引入新色相。
8. iOS 深色版以默认版为底稿：构图和主体特征不变，整体更收敛，可以换成夜晚的光照。透明和着色外观由系统按分层渲染，各外观的核心特征保持一致。

导出：前景各层单独出矢量（SVG）或无羽化边的 PNG，底色或渐变写成参数，iOS 导入 Icon Composer 设液态玻璃效果并预览默认、深色、透明、着色外观；Android 自适应图标分前景、背景、单色三层。尺寸与安全区按 [BD-EXPORT-001](../../references/assets.md#bd-export-001)在接入时查官方资料，最小尺寸按 [BD-QA-001](../../references/assets.md#bd-qa-001)看本品牌的实际结果。

```text
Task mode: app icon
Subject: {{one main subject from the approved mark or concept}}; supporting elements: {{none OR how they relate to the subject}}
Composition: {{centered OR entering from one corner, most of it visible}} on a full-bleed square canvas; the platform applies the corner mask
Form: shape the subject with simple linear or radial gradients; no inner glow, no inner shadow, no extra specular strokes; crisp edges
Background: {{solid colour OR one hue at two lightness levels OR two adjacent vivid hues}}; no haze, no texture
Colour: highlights move toward a lighter neighbouring hue, never toward grey; shadows use a deeper, more saturated tone of the same family, never black
Appearance: {{default OR dark version of the default: same composition and features, subdued, night lighting}}
Output: background as colour or gradient values, each foreground layer as a separate file; {{size}}
```

检查：默认版与深色版并排，主体位置和特征一致；按交付平台的最小尺寸看主体。

来源：Kubai《启动图标的九个误区》https://x.com/Kubai087/status/2129825786463133802（2026-12-07）与《简化 AI 生成的图标》https://x.com/Kubai087/status/2115674219602452656（2026-10-29）；Apple Human Interface Guidelines · App icons https://developer.apple.com/design/human-interface-guidelines/app-icons（2026-12-20 查阅）。原帖说深色版可以做成夜晚状态，Apple 要求各外观的核心特征一致、不换元素，第 8 条按 Apple 收窄为「构图与特征不变，光照可变」。

<a id="icon-states"></a>
### 功能图标状态

用于界面图标要表现开/关、展开/折叠、显示/隐藏、有声/静音、已收藏/未收藏这类成对状态，配合 [BD-ICON-001](../../references/tokens.md#bd-icon-001)。

1. 图标与旁边文字同义，表意先于好看。
2. 先在所选图标集里找成对的图形，多数开源图标集成组提供；没有再派生，派生的变体与原图同网格、同描边、同端点和转角，文件名 `<原图名>-<状态>.svg`，来源记录写派生自哪个原图、改了什么。
3. 开与关在线性和实心之间切换：关为线性，开为实心。
4. 表示「已关闭或禁用某功能」时加一条斜线：斜线压过原图形的地方，把原图形断开约一个描边宽，斜线本身不断。
5. 两态切换做交叉淡化或形变，时长取 tokens 的最短档。

```text
Task mode: icon state pair
Icon set: {{set name and version, grid, stroke width, caps and joins}}
Icons and states: {{icon: off / on, expanded / collapsed, visible / hidden …}}
Rule: off = outline, on = filled; "disabled" adds one diagonal slash with a gap of one stroke width where it crosses the shape
Keep: the set's grid, stroke, caps and joins; reuse the set's own paired glyphs where they exist
Output: one SVG per state, named {{icon}}-{{state}}.svg
```

检查：16、20、24 三档与正文同排，两态一眼分得开；16 档下斜线缺口仍看得见。

来源：Kubai《功能图标的状态》https://x.com/Kubai087/status/2117125759487934952（2026-11-02）。

<a id="night-illustration"></a>
### 夜景版插图

用于空状态、登录页、引导页、场景面板这类位图装饰插图要配深色模式。矢量图形的颜色已经取自 tokens 时，随主题换色即可，不做夜景版；信息图、截图和照片素材也不做。

1. 以浅色版为参考图做图生图：构图、主体位置、裁切和比例不变，只把时间换成夜晚，光源换成月光、灯光或屏幕光。
2. 插图与界面相接的边缘取它所在表面在深色模式下的颜色（放在页面底上取默认表面，放在卡片里取卡片表面），让图融进界面。
3. 图上压文字时按暗色表面重测对比度。

```text
Task mode: night version of an illustration
Reference: {{light illustration path}}, controls composition, subject placement, crop and aspect ratio
Change: daytime to night; light from {{moon OR lamps OR screens}}; palette moves to deep blue-grey
Edges: blend into {{dark surface hex from tokens}} where the image meets the interface
Keep: every subject, its position and silhouette; no new objects
Output: same size as the reference, named {{name}}-dark.{{ext}}
```

交付：两版成对命名（`<名字>-light`、`<名字>-dark`），使用说明写明切换方式（`<picture>` 配 `prefers-color-scheme`，或跟随项目的主题类名）。检查：两版叠在一起切换，主体不跳位。

来源：Kubai《深浅模式的背景图》https://x.com/Kubai087/status/2118741509935972515（2026-11-07）。
