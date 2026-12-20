import { parseColor } from '../lib/color.mjs';

const esc = s => String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const label = { light: '浅色', dark: '暗色' };
const hex = c => '#' + [c.r, c.g, c.b].map(n => Math.round(n).toString(16).padStart(2, '0')).join('').toUpperCase();
const styles = `
.scale + .scale{margin-top:52px}
.scale h3{font:600 18px/1.4 var(--doc-en,system-ui),sans-serif;margin:0 0 20px}
.tone-strip{display:flex;flex-wrap:wrap;border-radius:12px 12px 0 0;overflow:hidden;margin-bottom:24px}
.tone-strip div{flex:1;min-width:24px;color:inherit;font:12px/1.4 var(--doc-mono,monospace);text-align:center}
.tone-strip i{height:clamp(52px,7vw,88px);display:block;margin-bottom:10px}
.scale .ramp{border-top:1px solid color-mix(in srgb,currentColor 13%,transparent)}
.scale .ramp tbody tr:hover{background:color-mix(in srgb,currentColor 4%,transparent)}
@media(max-width:480px){.tone-strip div{font-size:10px}.scale + .scale{margin-top:36px}}
.ramp{width:100%;border-collapse:collapse;table-layout:fixed;font:14px/1.4 system-ui,sans-serif;color:inherit;font-variant-numeric:tabular-nums}
.ramp :is(th,td){border-block-end:1px solid color-mix(in srgb,currentColor 13%,transparent);padding:9px 12px;text-align:left;overflow-wrap:anywhere}
.ramp th:first-child{width:24%}.ramp tbody th{font-weight:500}.ramp thead th{font-size:13px;font-weight:600;color:inherit}
.ramp .swatch{display:flex;align-items:center;gap:12px;font:14px/1.4 ui-monospace,monospace}
.ramp i{width:42px;height:26px;border-radius:5px;outline:1px solid #80808044;outline-offset:-1px;flex:none;display:flex;overflow:hidden}
.ramp i:before,.ramp i:after{content:"";flex:1;background:var(--ink)}
.ramp i:after{background:var(--paint)}
.ramp em{margin-inline-start:auto;font:12px/1.5 ui-monospace,monospace;background:color-mix(in srgb,currentColor 7%,transparent);border-radius:4px;padding:2px 7px}
.ramp .key{display:block;overflow-wrap:anywhere;font:12px/1.5 ui-monospace,monospace;opacity:.73}
@media(max-width:600px){.ramp :is(th,td){padding:8px 4px}.ramp th:first-child{width:19%}.ramp .swatch{font-size:11px;gap:4px;flex-wrap:wrap}.ramp i{width:100%;height:18px}.ramp em{padding:0 2px;font-size:10px}.ramp .key{font-size:10px}}
`;

export function colorTable(rows, ctx) {
  const { modes, val, role, kebab } = ctx;
  const cell = (path, m) => {
    const color = parseColor(val(path, m));
    if (!color) throw new Error('Invalid color at ' + path + ' in ' + m);
    const alpha = +(color.a * 100).toFixed(2);
    const pct = Math.abs(alpha - Math.round(alpha)) < .2 ? Math.round(alpha) : alpha;
    const surface = role('surface.default') && parseColor(val(role('surface.default'), m));
    const backdrop = surface ? hex(surface) : 'repeating-conic-gradient(#ccc 0 25%,#fff 0 50%) 0/8px 8px';
    return `<td><span class="swatch"><i data-path="${esc(path)}" data-mode="${m}" title="${esc(val(path, m))}" style="--ink:${hex(color)};--paint:rgb(${color.r} ${color.g} ${color.b} / ${color.a});background:${backdrop}"></i>${hex(color)}${color.a < 1 ? '<em>'+pct+'%</em>' : ''}</span></td>`;
  };
  return `<table class="ramp"><thead><tr><th scope="col">名称</th>${modes.map(m => '<th scope="col">'+label[m]+'</th>').join('')}</tr></thead><tbody>${rows.map(([name, path, hint]) =>
    `<tr><th scope="row" title="${esc(kebab(path))}">${esc(name)}${hint ? '<span class="key">'+esc(hint)+'</span>' : ''}</th>${modes.map(m => cell(path, m)).join('')}</tr>`).join('')}</tbody></table>`;
}

export function scaleSection(groups, ctx) {
  return groups.map(g => {
    const rows = g.steps.map(k => [k, g.path + '.' + k]);
    const strip = rows.map(([k, p]) => `<div><i style="background:var(${esc(ctx.kebab(p))})"></i>${esc(k)}</div>`).join('');
    return `<div class="scale"><h3>color / ${esc(g.name)}</h3><div class="tone-strip" aria-hidden="true">${strip}</div>${colorTable(rows, ctx)}</div>`;
  }).join('');
}

export { styles as scaleStyles };

export function foundations(ctx, groups, css, brand) {
  const { modes, val, role, kebab, kids, component: b } = ctx;
  const available = p => typeof p === 'string' && modes.every(m => val(p, m) !== undefined);
  const roles = [
    ['页面', role('surface.default')], ['正文', role('text.primary')], ['次要文字', role('text.secondary')],
    ['主按钮', b.pair.fill], ['按钮文字', b.pair.text], ['链接', b.link], ['选中', role('selection')],
    ['分隔线', role('divider')], ['错误', role('feedback.error')], ['焦点', role('focusRing.color')]
  ].filter(([, p]) => available(p)).map(([n, p]) => [n, p, p.replace(/^semantic[.]color[.]/, '')]);
  const type = kids('semantic.typography').flatMap(k => {
    const t = val('semantic.typography.'+k);
    if (!Number.isFinite(t?.fontSize)) return [];
    return [`<div class="sample"><code>${esc(k)}</code><span style="font-size:${t.fontSize}px;font-weight:${Number(t.fontWeight)}">晨光与海岸 Aa</span><small>${t.fontSize} px · ${esc(+Number(t.lineHeight).toFixed(3))} 行高 · ${esc(t.fontWeight)}</small></div>`];
  }).join('');
  const metrics = [['间距','space'],['圆角','radius'],['阴影','elevation']].map(([name, category]) => {
    const chips = kids('semantic.'+category).map(k => {
      const p = 'semantic.'+category+'.'+k, v = val(p);
      if (!Number.isFinite(v) && category !== 'elevation') return '';
      const prop = {space:'width',radius:'border-radius',elevation:'box-shadow'}[category];
      return `<div><b class="${category}" style="${prop}:var(${esc(kebab(p))})"></b><code>${esc(k)}</code> ${Number.isFinite(v) ? v+' px' : ''}</div>`;
    }).join('');
    return chips ? '<h3>'+name+'</h3><div class="metrics">'+chips+'</div>' : '';
  }).join('');
  const style = pairs => esc(pairs.filter(([,p])=>available(p)).map(([key,p]) => key+':var('+kebab(p)+')').join(';'));
  const sample = modes.map(m => {
    const btn = [b.pair.fill, b.pair.text].every(available) ? `<span class="save" style="${style([['background',b.pair.fill],['color',b.pair.text],['min-height',b.height],['padding-inline',b.padding],['border-radius',b.radius]])}">保存更改</span>` : '';
    const link = available(b.link) ? `<u style="${style([['color',b.link]])}">查看详情</u>` : '';
    return btn || link ? `<div class="demo" data-theme="${m}" style="${style([['background',role('surface.default')],['color',role('text.primary')]])}"><small>${label[m]}</small>${btn}${link}</div>` : '';
  }).join('');
  return `<!doctype html><html lang="zh-CN" data-theme="${ctx.base}"><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'">
<title>${esc(brand)} · 设计基础</title><style>
${css.replace(/<\/style/gi, '&lt;/style')}
*{box-sizing:border-box}body{margin:0;background:#fff;color:#1e2226;font:15px/1.55 system-ui,sans-serif}
main{max-width:960px;margin:auto;padding:44px 32px 88px}header{display:flex;align-items:center;justify-content:space-between;gap:1em}
h1,h2,h3{margin:0;line-height:1.35}h1{font-size:28px;letter-spacing:-.04em}h2{font-size:20px;margin:42px 0 14px}
h3{font-size:16px;margin:26px 0 6px}p,small{color:#555f69;font-size:13px}p{margin:10px 0 18px}
nav{display:flex;gap:16px;flex-wrap:wrap}a{color:inherit;font-size:14px;text-underline-offset:5px;text-decoration-color:#a3acb5}
.ramp{border-top:1px solid #dce1e5}.ramp thead{background:#f5f6f7}.ramp tbody tr:hover{background:#f8fafb}
.sample{display:grid;grid-template-columns:24% 1fr auto;gap:10px;align-items:center;border-bottom:1px solid #e1e5e8;padding-block:12px}
.metrics,.pair,.demo{display:flex;align-items:center;gap:20px;flex-wrap:wrap}.metrics{padding:14px 0;gap:28px;font-size:13px}
.metrics b{display:block;width:48px;height:32px;background:#e6ebef;margin-bottom:9px}.metrics .space{height:10px;background:#617384}.metrics .elevation{background:white}
.pair{gap:10px;align-items:stretch}.demo{flex:1;min-width:min(100%,255px);padding:24px;gap:16px;border:1px solid #80808033;border-radius:10px}
.demo small{width:100%;color:inherit}.save{display:inline-flex;align-items:center;justify-content:center;font-weight:600;padding:6px 14px}
@media(max-width:650px){main{padding:22px 12px}header{display:block}nav{margin-top:16px}.sample{display:flex;align-items:baseline;flex-wrap:wrap}.sample code{min-width:85px}.sample small{width:100%}h1{font-size:23px}}
${styles}</style><main><header><h1>${esc(brand)} · 设计基础</h1><nav>${[[groups.length,'scale','色阶'],[roles.length,'roles','语义色'],[type || metrics,'sizes','排版与尺寸'],[sample,'controls','组件']].filter(([ok])=>ok).map(([,id,n])=>'<a href="#'+id+'">'+n+'</a>').join('')}</nav></header>
${groups.length ? '<div id="scale"><p>半透明色块左侧是原色，右侧是叠加效果。悬停在档位上可查看 CSS 变量。</p>'+scaleSection(groups,ctx)+'</div>' : ''}
${roles.length ? '<h2 id="roles">语义色</h2>'+colorTable(roles,ctx) : ''}
${type || metrics ? '<h2 id="sizes">排版与尺寸</h2><p>默认模式的参数。文字用本机字体预览。</p>'+type+metrics : ''}
${sample ? '<h2 id="controls">组件用色</h2><p>按基础主题预览。项目局部样式和交互状态请在实际组件中核对。</p><div class="pair">'+sample+'</div>' : ''}
</main></html>`;
}
