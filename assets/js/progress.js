/*
  Local lesson progress. Stored only in this browser (localStorage), nothing is sent anywhere.
  Markup hooks:
    [data-progress-toggle][data-progress-key]  — button on a lesson/assignment page
    [data-progress-key]                         — any element that should get .is-done
    [data-progress-scope] … [data-progress-counter] — counter "done/total" of keys inside the scope
    [data-progress-keys='["/a/","/b/"]']        — summary (bar + text) for a list of keys
*/
(() => {
  "use strict";
  const STORE = "lessonProgress:v1";
  const read = () => {
    try { return JSON.parse(localStorage.getItem(STORE)) || {}; } catch (e) { return {}; }
  };
  const write = (data) => {
    try { localStorage.setItem(STORE, JSON.stringify(data)); return true; } catch (e) { return false; }
  };
  const plural = (n, one, few, many) => {
    const m10 = n % 10, m100 = n % 100;
    if (m10 === 1 && m100 !== 11) return one;
    if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return few;
    return many;
  };

  const render = () => {
    const done = read();

    document.querySelectorAll("[data-progress-key]").forEach((el) => {
      el.classList.toggle("is-done", Boolean(done[el.dataset.progressKey]));
    });

    document.querySelectorAll("[data-progress-toggle]").forEach((box) => {
      const isDone = Boolean(done[box.dataset.progressKey]);
      box.hidden = false;
      box.dataset.state = isDone ? "done" : "";
      const label = box.querySelector("[data-progress-label]");
      const button = box.querySelector("[data-progress-button]");
      if (label) label.textContent = isDone ? box.dataset.textDone : box.dataset.textTodo;
      if (button) {
        button.textContent = isDone ? "Скасувати позначку" : box.dataset.textAction;
        button.setAttribute("aria-pressed", String(isDone));
      }
    });

    document.querySelectorAll("[data-progress-scope]").forEach((scope) => {
      const counter = scope.querySelector("[data-progress-counter]");
      if (!counter) return;
      const keys = [...scope.querySelectorAll("[data-progress-key]")].map((e) => e.dataset.progressKey);
      const n = keys.filter((k) => done[k]).length;
      counter.textContent = n ? `${n}/${keys.length}` : String(keys.length);
      counter.classList.toggle("is-complete", n > 0 && n === keys.length);
    });

    document.querySelectorAll("[data-progress-keys]").forEach((box) => {
      let keys = [];
      try { keys = JSON.parse(box.dataset.progressKeys); } catch (e) {}
      if (!keys.length) return;
      const n = keys.filter((k) => done[k]).length;
      const total = keys.length;
      if (box.hasAttribute("data-progress-hide-empty") && n === 0) { box.hidden = true; return; }
      box.hidden = false;
      const bar = box.querySelector("[data-progress-bar]");
      if (bar) bar.style.setProperty("--progress", `${Math.round((n / total) * 100)}%`);
      const text = box.querySelector("[data-progress-text]");
      if (text) {
        const unit = box.dataset.progressUnit === "short"
          ? ""
          : " " + plural(total, "уроку", "уроків", "уроків");
        text.textContent = n === total
          ? (box.dataset.progressUnit === "short" ? "Пройдено" : "Курс пройдено повністю")
          : `Пройдено ${n} з ${total}${unit}`;
      }
      box.classList.toggle("is-complete", n === total);
    });
  };

  document.querySelectorAll("[data-progress-toggle]").forEach((box) => {
    const button = box.querySelector("[data-progress-button]");
    if (!button) return;
    button.addEventListener("click", () => {
      const data = read();
      const key = box.dataset.progressKey;
      if (data[key]) delete data[key];
      else data[key] = new Date().toISOString();
      if (!write(data)) {
        const label = box.querySelector("[data-progress-label]");
        if (label) label.textContent = "Браузер не дозволяє зберегти прогрес (можливо, приватний режим).";
        return;
      }
      render();
    });
  });

  window.addEventListener("storage", (e) => { if (e.key === STORE) render(); });
  window.addEventListener("pageshow", render);
  render();
})();
