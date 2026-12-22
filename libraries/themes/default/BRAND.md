# Default Theme · 项目视觉入口

扁平、安静、留白充足。层级靠字号、字重、间距和底色拉开；黑白做主操作，彩色只表示状态、分类和链接。依据：Default Theme 1.0.0。

| 要做的事 | 做法 |
| --- | --- |
| 一张卡片 | `bg-card rounded-lg shadow-raised`，内距 16。`shadow-raised` 是 0.5px 描边，不是投影；卡片里不再套带框的卡片 |
| 浮起来的东西（菜单、弹窗、提示条） | `bg-popover shadow-overlay`。只有它们有投影 |
| 分组 | 先拉开间距（组内 8、组间 16、区块 32），不够再加一条 `border-border` 细线，再不够换底色 `bg-muted` |
| 强调一处内容 | 每屏一个黑底主按钮；其余用字重和 `text-foreground` / `text-muted-foreground` 区分 |

不用渐变、玻璃、发光、文字阴影、彩色粗边和装饰性插画。弹窗遮罩只压暗，不加模糊。选中、错误、成功都另给图标或文字，不只换颜色。交互细节（弹层选哪种、加载等多久、空状态写什么）查 [PATTERNS.md](PATTERNS.md)。

## 接入

**Tailwind v4 或 shadcn/ui**：全局 CSS 只引 `theme.css` 一份。它已带上 `tokens.shadcn.css`、字体、affectUI 变量、状态层和基础排版，这些文件不再单独引。

```css
@import "tailwindcss";
@import "../brand/theme.css";   /* 按实际目录改相对路径 */
```

shadcn 模板自带的 `:root` / `.dark` 颜色变量、`@theme inline` 映射、`@custom-variant dark` 和字体包引入全部删掉，否则写在后面的模板值会盖掉主题。

**不用 Tailwind**：依次引 `tokens.css`、`fonts/fonts.css`、`affectui.css`、`state-layer.css`、`base.css`。

**亮暗**：`<html>` 写 `lang`，并始终带 `data-theme="light"` 或 `"dark"`，因为 affectUI 组件的部分私有颜色只认祖先上的显式标记，不读系统偏好。跟随系统也要写成解析后的值（ui-constraints `THEME-003` 的做法 ②）。Next.js 用 next-themes，`attribute="data-theme"`、`enableSystem`；其他项目在 `<head>` 最前面放：

```html
<meta name="color-scheme" content="light dark">
<script>
(() => {
  const dark = matchMedia("(prefers-color-scheme: dark)");
  const apply = () => {
    let saved = null;
    try { saved = localStorage.getItem("theme"); } catch {}
    document.documentElement.dataset.theme = saved === "light" || saved === "dark" ? saved : dark.matches ? "dark" : "light";
  };
  apply();
  dark.addEventListener("change", apply);
})();
</script>
```

**原生 App**：由项目脚本从 `tokens.resolved.json`、`tokens.resolved.dark.json` 生成主题模块。颜色、圆角、间距、动效照用；字体用系统字体，正文字号与触控尺寸按平台规范（iOS 44pt、Android 48dp）；affectUI 与 CSS 文件不适用。

## 组件

先装 affectUI Clean，没有的再用 shadcn/ui，两边都没有才自己写。一个项目只用 Clean 一种风格，文件名带 `-clean`。

- 安装：`components.json` 的 `registries` 登记 `@affectui`（地址 `https://registry.collectui.pro/api/r/affectui/{name}.json`，请求头 `Authorization: Bearer ${AFFECTUI_TOKEN}`），密钥只放 git 忽略的 `.env.local`，再 `pnpm dlx shadcn@latest add @affectui/<名字>-clean`。免费组件也要密钥；拿不到时，用 affectui MCP 的 `get_source` 取源码，原样写进 `components/ui/<名字>-clean.tsx`；MCP 也没有连上时改用 shadcn/ui。选哪个组件、怎么传参查 affectui 技能或 affectui MCP。
- affectUI 文件保持安装时的原样，不改源码，不从外面套样式；要改颜色、圆角、字体就改 token。它自带悬停、按下和焦点样式，不再加 `state-layer`。唯一的例外是写死的英文界面文案（工具调用卡的 `Failed`、输入框的 `Optional`、复制按钮的 `Copied`）：没有参数可传时，中文产品只改这几处文字，并在提交说明里写明。
- 自带边框的组件（`EmptyState`、`ToolCallCard`、`Card`）不再放进卡片。
- shadcn 与自写组件：可点的元素挂 `state-layer focus-ring`，删掉组件自带的 `hover:bg-*`、`hover:text-*`、`focus-visible:ring-*`、`outline-none`、`disabled:opacity-*`。`state-layer` 要挂在有子元素的标签上，输入框挂外层并加 `is-field`。
- affectUI 的整页区块、插画和动效只用于官网和宣传页。

| 组件 | 属性 → token（`semantic.*`） |
| --- | --- |
| 主按钮、勾选、开关 | 底 `color.action.primary`，字 `color.text.onAction` |
| 次按钮 | 底 `color.surface.raised`，边 `color.border.strong`，字 `color.text.primary` |
| 危险按钮 | 边和字 `color.feedback.error`；只出现在确认步骤里 |
| 输入框 | 底 `color.surface.raised`，边 `color.border.strong`，占位字 `color.text.tertiary`；出错时边和提示用 `color.feedback.error` |
| 选中的行或标签 | 底 `color.surface.selected`，字 `color.text.primary` 加粗一档 |
| 行内链接 | `color.text.link`，常显下划线 |
| 徽标 | 底 `color.feedback.<状态>Soft`，字 `color.feedback.<状态>` |
| 焦点环 | `state.focusRing`，宽与间距取同组 token |

## 写法

| 类别 | 写法 |
| --- | --- |
| 底色 | `bg-background` 页面、`bg-card` 卡片、`bg-muted` 凹陷区、`bg-accent` 选中、`bg-popover` 浮层、`bg-overlay-scrim` 遮罩 |
| 文字 | `text-foreground` 正文、`text-muted-foreground` 次要、`text-tertiary-foreground` 时间与占位；`text-icon-muted` 只给图标，做文字对比度不够 |
| 状态 | `text-success` + `bg-success-soft`；另有 `info`、`warning`、`error` |
| 色阶 | `gray` 和 `blue green amber orange red pink purple teal cyan` 各 50–950，用法见下表。`dark:` 不用再写一遍，同名类在暗色下自动换成配对的一档；`slate`、`zinc`、`indigo` 等没有接管，不用 |
| 字号 | `text-caption` 12、`text-label` 13、`text-body` 14、`text-body-strong`、`text-heading3` 16、`text-heading2` 20、`text-heading1` 24、`text-figure` 28 大数字、`text-code` 13。官网标题写 `var(--semantic-typography-display-*)`（40 / 56 / 72） |
| 字体 | `font-sans`（Inter 加系统中文字体，中文页面直接用）、`font-mono` 只给代码和 ID |
| 圆角 | `rounded-sm` 5、`rounded-md` 7 控件、`rounded-lg` 10 卡片、`rounded-xl` 14 弹窗、`rounded-full`。内圆角 = 外圆角 − 内距，最小 4 |
| 间距 | 4 的倍数：`gap-2` 组内、`gap-4` 组间、`gap-8` 区块、`p-4` 卡片内距 |
| 控件高 | 紧凑 28、默认 32、大 36；触屏可点区域不小于 44 |
| 动效 | `duration-fast ease-enter` 进入；离开用 `ease-exit` 并短一档；移动 `ease-move`；`ease-overshoot` 只给 64px 以内的小确认。位移和缩放写在 `motion-safe:` 里，减弱动态时只留颜色与透明度变化 |
| 图标 | Lucide，16 / 20 / 24，描边 1.75（`strokeWidth={1.75}`）；SVG 在 `assets/icons/`，包里没有的从 Lucide 取 |
| 图表 | `chart-1`–`chart-5`，第 6 色 `var(--semantic-color-data-viz-series-6)`。系列色和状态色相近，图表里的成功、失败要加图标或文字 |

项目的 `cn()` 要把字号类登记给 tailwind-merge，否则它把 `text-label` 当成颜色，和 `text-primary-foreground` 同写时会丢掉一个：

```ts
import { extendTailwindMerge } from "tailwind-merge";
const twMerge = extendTailwindMerge({ extend: { classGroups: { "font-size": [
  { text: ["caption", "label", "body", "body-strong", "heading3", "heading2", "heading1", "figure", "code"] },
] } } });
```

### 色阶每一档的用途

亮色和暗色同一档位号用途相同。

| 档位 | 用途 |
| --- | --- |
| 50 | 大面积淡底 |
| 100 | 徽标、图标底、提示条底 |
| 200 | 选中、悬停的底 |
| 300 | 彩色描边 |
| 400 | 进度条轨道、不可用的填充 |
| 500 | 圆点、图标、图形（affectUI 原色） |
| 600 | 实心填充，字用 `text-primary-foreground` |
| 700 | 彩色文字，放在 50–200 和各层表面上都不低于 4.5:1 |
| 800–950 | 更重的文字 |

## 换品牌色

```bash
node <visual-system 技能目录>/scripts/add-scale.mjs brand brand '#品牌色' --primary
```

第一个 `brand` 是目录，第二个是色阶名。它把亮暗各 11 档写进 `tokens.json`、`modes/dark.json` 和 `theme.css`（得到 `bg-brand-100`、`text-brand-700` 等类名），并让主操作改用其中按下后仍有 4.5:1 的一档。shadcn 的 `primary` 与 affectUI 的主色随之变，组件不用动。去掉 `--primary` 时只加色阶，主操作仍是黑白。写完按下一节重建并检查。

## 重建与检查

`tokens.css`、`tokens.shadcn.css`、`tokens.tailwind.css`、`tokens.resolved*.json`、`examples/` 由 `tokens.json` 和 `modes/` 生成，不手改。在项目根目录执行：

```bash
node <visual-system 技能目录>/scripts/build-tokens.mjs brand
node <visual-system 技能目录>/scripts/specimen/render-specimen.mjs brand
node <visual-system 技能目录>/scripts/check-tokens.mjs brand
```

组件样例页：[examples/specimen.html](examples/specimen.html)。

## 已知缺口

没有 Logo、应用图标和插画；字体文件只含 Inter 拉丁字符，中文用系统字体。
