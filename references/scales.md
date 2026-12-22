# 色阶

<a id="bd-scale-001"></a>
## BD-SCALE-001 · 亮暗配对的色阶

- 触发：新建或修改一组颜色的档位、亮暗模式的对应关系，或要一张色阶预览。
- 规则：先读项目现有的变量与实际用处。用户给出的名称、档位顺序、透明度和模式原样保留。新系统从中性色和品牌色起步，亮暗 11 档用 `node <visual-system 技能目录>/scripts/scale.mjs '#亮色' ['#暗色']` 计算（600 与 700 档按对比度求解），每档用途见 [Default Theme](../libraries/themes/default/BRAND.md#色阶每一档的用途)；项目没有自己的档位时，新实色组用 50、100–900（每 100 一档）、950 共 11 档。其他色组只在有实际用途时才加。透明度色阶每个模式只用一个基色，透明度写在每一档上，禁止从档位编号推算透明度。分类色和 tint、strong、text 这类按用途命名的颜色不并进数字色阶，因为用途和亮度次序不能一一对应。
  1. profile-2 里同值的颜色复用同一个 primitive，新色值写进 `primitive.color`。默认模式下把 `semantic.color.scale.<色组>.<档位>` 绑到 primitive；每个其他模式的 `modes/<mode>.json` 里，同一 semantic 路径改指配对的 primitive，值不变的路径写进 `$coverage.confirmedSame`（这里是设计决定，确认两种模式确实同值即可；schema §8 要求截图佐证的说法针对截图提取）。改已有色阶时保留原路径；已有的 semantic 色组不在 `scale` 下时，把它的路径登记进 [specimen.json](specimen-spec.md) 的 `scales`。缺的模式不补造，也不按数组下标对应两套颜色。
  2. 例：`color/ink/60` 是 6% 透明度，tokens.json 里指 `{primitive.color.inkLight.60}`，modes/dark.json 里指 `{primitive.color.inkDark.60}`。要保住精确透明度时写 `rgb(30 34 38 / 6%)`；用 8 位透明度时写明取整。组件引用按用途命名的角色（文字、表面、边框、操作、选中、反馈、焦点），这些角色与选中的档位指向同一个 primitive；profile-2 里每个实测的 semantic 叶子直接绑 primitive。组件名在各模式之间不变。
- 产物：每档一行、每个模式一列的色阶表，基色与透明度写在一起。用户要标出每档能放什么文字时，每档加一列：本系统主文字色与白字里达标的那个及实测对比度（正文 4.5:1，大字 3:1），两者都不达标写「不放文字」。只要文字答复时只交这张表和要求的对应关系；要文件时按 [BD-TOKEN-001](tokens.md#bd-token-001)生成。
- 验证：核对实际档位键、模式覆盖、基色与透明度。实色色阶检查有没有意外的明暗倒序；透明度色阶在目标表面上检查透明度逐档递增。文字和控件按叠加后的颜色测对比度，用户没要求逐档标注时，不给没用到的色块定对比度门槛。要求接入时，在消费组件里切换两种模式核对角色取值；`check-tokens` 报 `SCALE_COVERAGE` 时补齐该模式的绑定或 `confirmedSame`。
