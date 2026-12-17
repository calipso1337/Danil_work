{
// ====== Ваши данные: поменяйте здесь, и они обновятся на всех страницах ======
const ME = {
  name: "Данил",
  tg: "your_username", // ваш ник в Telegram без @
};
// ============================================================================
const url = "https://t.me/" + ME.tg;
document.querySelectorAll("[data-tg]").forEach(a => { a.href = url; });
document.querySelectorAll("[data-tg-text]").forEach(e => { e.textContent = "@" + ME.tg; });
document.querySelectorAll("[data-name]").forEach(e => { e.textContent = ME.name; });
document.querySelectorAll("[data-initial]").forEach(e => { e.textContent = ME.name[0]; });
document.querySelectorAll("[data-year]").forEach(e => { e.textContent = new Date().getFullYear(); });
const here = location.pathname.split("/").pop() || "index.html";
document.querySelectorAll("nav a").forEach(a => { if (a.getAttribute("href") === here) a.setAttribute("aria-current", "page"); });

const f = document.getElementById("order");
if (f) {
  const q = new URLSearchParams(location.search).get("s");
  if (q && f.service.querySelector(`option[value="${q}"]`)) f.service.value = q;
  const out = document.getElementById("out"), st = document.getElementById("st");
  f.addEventListener("submit", async e => {
    e.preventDefault();
    const t = [
      "Здравствуйте! Хочу оформить заказ.",
      "Услуга: " + f.service.value,
      "Имя: " + f.cname.value,
      f.deadline.value && "Срок: " + f.deadline.value,
      f.budget.value && "Бюджет: " + f.budget.value,
      "Задача: " + f.task.value
    ].filter(Boolean).join("\n");
    out.textContent = t; out.classList.add("on");
    try { await navigator.clipboard.writeText(t); st.textContent = "Текст заявки скопирован. Откройте Telegram и вставьте его в чат."; }
    catch { st.textContent = "Скопируйте текст заявки выше и отправьте его мне в Telegram."; }
    document.getElementById("go").hidden = false;
  });
}

// ====== Бегущий код на фоне ======
(() => {
  const cv = document.createElement('canvas'); cv.id = 'codebg'; cv.setAttribute('aria-hidden', 'true');
  document.body.prepend(cv);
  const g = cv.getContext('2d'); if (!g) return;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const src = `const bot = new Telegraf(process.env.TOKEN);
bot.start(ctx => ctx.reply('Привет! Чем помочь?'));
bot.on('text', async ctx => { await save(ctx.message); });
<section class="hero">
  <h1>Сайты под ключ</h1>
  <a class="btn" href="#order">Заказать</a>
</section>
def calc_load(n: int) -> float:
    return sum(x ** 2 for x in range(n)) / n
import { useState } from 'react';
export default function Order() {
  const [sent, setSent] = useState(false);
  return <form onSubmit={send}>…</form>;
}
SELECT name, price FROM orders WHERE status = 'new';
.card { display: grid; gap: 24px; border-radius: 22px; }
fetch('/api/orders', { method: 'POST', body: data })
  .then(r => r.json()).then(render);
class Coursework:
    def __init__(self, topic):
        self.topic = topic
@media (max-width: 600px) { .grid { grid-template-columns: 1fr } }
git commit -m "feat: оплата в боте"
npm run build && npm run deploy
for (let i = 0; i < keys.length; i++) draw(keys[i]);
if __name__ == "__main__":
    main()`.split('\n');
  const cols = ['#c25bff', '#e9a3ff', '#ff3ea5', '#8f7aa0', '#38c8ff'];
  let W, H, dpr, lanes = [], lh = 20;
  function setup() {
    dpr = Math.min(devicePixelRatio || 1, 1.5);
    W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr;
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    const size = W < 600 ? 11 : 13; lh = size * 1.7;
    g.font = `${size}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`;
    const lw = W < 600 ? 260 : 420, n = Math.max(1, Math.ceil(W / lw));
    lanes = Array.from({ length: n }, (_, i) => ({ x: i * lw + 16, off: Math.random() * src.length * lh, v: 8 + Math.random() * 10, start: Math.floor(Math.random() * src.length) }));
  }
  function draw(dt) {
    g.clearRect(0, 0, W, H);
    for (const L of lanes) {
      L.off += L.v * dt;
      const first = Math.floor(L.off / lh), shift = L.off % lh;
      for (let r = 0; r * lh < H + lh; r++) {
        const i = (L.start + first + r) % src.length, line = src[i];
        const y = H - (r * lh - shift) - 6;
        const k = (i * 7 + L.start) % cols.length;
        g.globalAlpha = 0.085;
        g.fillStyle = cols[k];
        g.fillText(line, L.x, y);
      }
    }
  }
  setup(); addEventListener('resize', setup);
  let last = performance.now(), acc = 0;
  function loop(t) {
    const dt = Math.min(0.1, (t - last) / 1000); last = t; acc += dt;
    if (acc >= 1 / 30) { draw(acc); acc = 0; }
    if (!still) requestAnimationFrame(loop);
  }
  if (still) draw(0); else requestAnimationFrame(loop);
})();
}
