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
}
