/**
 * Gera public/og-image-servicos.png (1200x630): a previa de link de /servicos no WhatsApp,
 * LinkedIn e redes. Mesmo visual da og-image.png (fundo preto, Inter), com a oferta, o preco de
 * entrada e a captura real do site da Oficina.
 *
 *   node scripts/og/build-og-servicos.cjs
 *
 * Precisa do Playwright com Chromium (nao e dependencia do projeto). Rode de novo quando mudar o
 * titulo ou o preco de entrada (prices.landing em src/content/services.ts) e suba o ?v= da imagem
 * em `ogImage` (mesmo arquivo), para o WhatsApp nao mostrar a versao antiga do cache.
 */
const { chromium } = require('playwright');
const { readFileSync } = require('node:fs');
const { resolve } = require('node:path');

const root = resolve(__dirname, '../..');
const b64 = (p) => readFileSync(resolve(root, p)).toString('base64');
const font = (w) => `@font-face{font-family:Inter;font-weight:${w};src:url(data:font/woff2;base64,${b64(`node_modules/@fontsource/inter/files/inter-latin-${w}-normal.woff2`)}) format('woff2')}`;
const shot = `data:image/webp;base64,${b64('src/assets/projects/oficina-site.webp')}`;

const html = `<!doctype html><html><head><meta charset="utf-8"><style>
${font(500)}${font(700)}${font(800)}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;background:#000;color:#fff;font-family:Inter,sans-serif;position:relative;overflow:hidden}
.left{position:absolute;left:72px;top:64px;width:560px}
.eyebrow{font-size:20px;font-weight:500;letter-spacing:.08em;text-transform:uppercase;color:#a3a3a3}
h1{margin-top:22px;font-size:60px;line-height:1.04;font-weight:800;letter-spacing:-.025em}
.price{margin-top:30px;display:flex;align-items:baseline;gap:12px}
.price .from{font-size:22px;color:#a3a3a3;font-weight:500}
.price .v{font-size:44px;font-weight:800;color:#ff5a45;letter-spacing:-.02em}
.foot{position:absolute;left:72px;bottom:56px;font-size:22px;font-weight:500;color:#d4d4d4}
.foot b{color:#fff;font-weight:700}
.frame{position:absolute;right:-60px;top:92px;width:600px;border-radius:18px;overflow:hidden;border:1px solid rgba(255,255,255,.16);box-shadow:0 30px 80px rgba(0,0,0,.6)}
.frame img{display:block;width:100%}
.tag{position:absolute;right:72px;bottom:56px;display:flex;align-items:center;gap:10px;font-size:20px;font-weight:500;color:#e5e5e5;background:rgba(0,0,0,.72);border:1px solid rgba(255,255,255,.18);border-radius:999px;padding:10px 18px}
.dot{width:10px;height:10px;border-radius:50%;background:#ff5a45}
.fade{position:absolute;inset:0;background:linear-gradient(90deg,#000 48%,rgba(0,0,0,0) 62%)}
</style></head><body>
<div class="frame"><img src="${shot}"></div>
<div class="fade"></div>
<div class="left">
  <p class="eyebrow">Sites e sistemas para negócios</p>
  <h1>Site que aparece no Google e sistema que organiza.</h1>
  <p class="price"><span class="from">a partir de</span><span class="v">R$ 600</span></p>
</div>
<p class="foot"><b>Matheus Ansel</b> · matheusansel.com/servicos</p>
<p class="tag"><span class="dot"></span>Caso real: oficina em produção</p>
</body></html>`;

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  await page.setContent(html, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  const out = resolve(root, 'public/og-image-servicos.png');
  await page.screenshot({ path: out, type: 'png' });
  await browser.close();
  console.log(`ok: ${out}`);
})();
