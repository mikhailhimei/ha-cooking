const esc = (v) =>
  String(v ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
const lines = (v) =>
  v
    .split("\n")
    .map((x) => x.trim())
    .filter(Boolean);
const icon = (name) => `<ha-icon icon="mdi:${name}"></ha-icon>`;
const art = `<svg viewBox="0 0 300 178" width="100%" height="100%" aria-hidden="true">
<ellipse fill="#d7c7a9" cx="155" cy="151" rx="94" ry="10"/>
<g stroke="#294938" stroke-width="3" stroke-linejoin="round" fill="#f9f2de">
<path d="M65 87Q72 144 134 151H167Q228 142 235 87Z"/>
<ellipse cx="150" cy="87" rx="85" ry="26"/>
<path fill="#eda84c" d="M73 92Q76 54 112 59Q135 29 162 53Q201 38 223 93Q155 128 73 92Z"/>
<g fill="none"><path d="M85 95Q97 44 158 98M94 99Q105 59 146 103M104 101Q113 74 134 105M124 63Q147 40 184 101M134 70Q147 57 171 104M163 62Q184 44 211 93M171 70Q185 61 200 97"/>
<path d="M138 51L249 13M151 55L260 24" stroke-width="5"/></g>
<g fill="#dc6244"><circle cx="107" cy="53" r="15"/><circle cx="190" cy="85" r="14"/></g>
<path fill="#72a16c" d="M134 56Q96 47 115 16Q142 20 134 56Q138 21 169 28Q165 56 134 56Z"/>
<path d="M78 117Q150 147 222 117" fill="none"/></g></svg>`;
const css = `
:host{display:block;height:100%;overflow:auto;color:var(--primary-text-color,#23372c);background:var(--primary-background-color,#faf9f5);font:16px/1.5 system-ui;--paper:var(--card-background-color,white);--green:#285a43;--soft:color-mix(in srgb,#69a47d 14%,var(--paper));--line:var(--divider-color,#deded7)}
*{box-sizing:border-box}main{max-width:1120px;margin:auto;padding:20px 5% 90px}header,.row,button,label.check{display:flex;align-items:center;gap:10px}header{justify-content:space-between;margin-bottom:32px}.row{flex-wrap:wrap}h1,h2,p{margin:0}h1{font:600 clamp(32px,5vw,48px)/1.14 Georgia,serif;letter-spacing:-1px}h2{font-size:21px}p,small{color:var(--secondary-text-color,#646c64)}button,input,textarea,select{color:inherit;font:inherit;border:none;background:var(--paper);padding:12px 15px;border-radius:14px;min-width:0}button{font-weight:550;cursor:pointer;justify-content:center;font-size:15px}button:hover{filter:brightness(.94)}button:disabled{opacity:.55;cursor:wait}.primary{background:var(--green);color:white}.flat{background:none;padding:9px}.soft{background:var(--soft)}.danger{color:#d65c47}input:not([type=checkbox]),textarea,select{width:100%;border:1px solid var(--line)}textarea{resize:vertical}input[type=checkbox]{accent-color:var(--green);height:20px;width:20px;flex:none}.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(255px,100%),1fr));gap:20px;margin-top:22px}.card{display:block;text-align:left;border:1px solid var(--line);padding:0;overflow:hidden;border-radius:22px;position:relative}.cover{background:#f3e8cf;height:190px;display:block}.cover img,img.hero{width:100%;height:100%;object-fit:cover;display:block}.card b,.card small{display:block;margin:14px 18px;overflow-wrap:anywhere}.card b{font:600 23px Georgia}.card small{font:14px system-ui}.empty{text-align:center;padding:5vh 0}.empty svg{max-width:320px}.empty button{margin:20px auto}.empty p{margin-top:8px}.sheet{max-width:760px;margin:auto;display:grid;gap:20px;overflow-wrap:anywhere}.sheet>*{min-width:0}.instruction img.hero,.step img.hero{object-fit:contain}.instruction{margin-bottom:20px}.instruction img,.step img{margin-top:12px;object-fit:contain}.sheet label{display:grid;gap:6px;font-weight:550}.sheet input,.sheet textarea{font-weight:400}.split{display:grid;grid-template-columns:1fr 1fr;gap:14px}img.hero{height:auto;max-height:380px;border-radius:22px}.sheet label.check{display:flex;padding:10px 0;border-bottom:1px solid var(--line);font-weight:400!important}.step{display:flex;gap:15px;padding:15px 0;white-space:pre-wrap}.step b{background:var(--soft);border-radius:50%;min-width:34px;height:34px;display:grid;place-items:center}details{background:var(--soft);border-radius:16px;padding:16px}summary{cursor:pointer;font-weight:600}details>*{margin:8px 0}#notice{position:fixed;bottom:24px;left:50%;transform:translateX(-50%);background:#203c30;color:white;border-radius:16px;padding:14px 22px;width:max-content;max-width:90%;z-index:10}#notice:empty,[hidden]{display:none!important}ha-icon{--mdc-icon-size:21px}#search{flex:1;min-width:140px}.tools{margin:24px 0 14px}.space{flex:1}@media(max-width:550px){main{padding:14px 16px 90px}header{margin-bottom:20px}.grid{gap:14px}.tools button{padding:12px}.tools span{display:none}}
`;
const layout = `
:host{overscroll-behavior-x:contain;touch-action:pan-y pinch-zoom;overflow-anchor:none}
header{margin-bottom:18px;position:relative;z-index:2}
header strong{font:600 24px Georgia}
header .flat{padding:11px}
.tools{margin:0 0 12px}
#search{padding:15px 18px;width:100%}
#add{position:fixed;bottom:calc(24px + env(safe-area-inset-bottom));right:clamp(18px,5vw,72px);border-radius:40px;padding:16px 23px;box-shadow:0 6px 22px #152f2333;z-index:3;transition:transform .22s,opacity .22s}
#add.away{transform:translateY(calc(120% + 60px + env(safe-area-inset-bottom)));opacity:0;pointer-events:none}
.tile{position:relative}.card{width:100%;height:100%}.quick{position:absolute;right:12px;top:12px;border-radius:50%;background:#fffffff2;color:#254832;box-shadow:0 2px 10px #0001}
.quick[aria-pressed=true]{color:#c74346}
.pop{position:relative}
.pop>div{position:absolute;right:0;top:100%;background:var(--paper);padding:6px;box-shadow:0 6px 32px #0002;border:1px solid var(--line);border-radius:18px;width:max-content}
.pop>div>*{justify-content:flex-start;width:100%;display:flex;align-items:center;padding:13px;gap:10px;cursor:pointer;font-size:15px}
#notice{z-index:5;bottom:100px}
@media(max-width:550px){header strong{font-size:21px}.sheet h1{font-size:32px}}
`;
class Cookbook extends HTMLElement {
  constructor() {
    super();
    this.root = this.attachShadow({ mode: "open" });
    this.$ = (s) => this.root.querySelector(s);
    this.root.innerHTML = `<style>${css}${layout}</style><main></main><div role="status" id="notice"></div>`;
    this.addEventListener("scroll", () => {
      const y = Math.max(0, this.scrollTop);
      if (!y || Math.abs(y - (this.lastY || 0)) > 4) {
        this.$("#add")?.classList.toggle("away", y > 0 && y > this.lastY);
        this.lastY = y;
      }
    });
    this.addEventListener(
      "touchstart",
      (e) => {
        this.startTouch =
          e.touches.length === 1 &&
          !e.composedPath().some((el) => el.matches?.("input,textarea,select"))
            ? e.touches[0]
            : null;
      },
      { passive: true },
    );
    this.addEventListener(
      "touchend",
      (e) => {
        const start = this.startTouch,
          end = e.changedTouches[0];
        this.startTouch = null;
        if (
          start &&
          this.$("#back") &&
          end.clientX - start.clientX > 75 &&
          Math.abs(end.clientY - start.clientY) < 50
        )
          this.back();
      },
      { passive: true },
    );
    this.onPop = () => {
      if (location.pathname !== this.path || !this.isConnected) return;
      this.goingBack = false;
      this.showHistoryView().catch((e) => this.note(e.message));
    };
    this.root.addEventListener("keydown", (e) => {
      if (e.key === "Escape") this.closeMenu();
    });
    this.root.addEventListener("click", (e) => {
      if (!e.target.closest("#more, .pop label")) this.closeMenu();
      const b = e.target.closest("button");
      if (!b) return;
      b.disabled = true;
      this.action(b)
        .catch((e) => this.note(e.message || String(e)))
        .finally(() => (b.disabled = false));
    });
  }
  connectedCallback() {
    window.addEventListener("popstate", this.onPop);
  }
  disconnectedCallback() {
    window.removeEventListener("popstate", this.onPop);
    this.observer?.disconnect();
    clearInterval(this.interval);
  }
  closeMenu() {
    const pop = this.$(".pop>div");
    if (pop) {
      pop.hidden = true;
      this.$("#more").setAttribute("aria-expanded", "false");
    }
  }
  async showHistoryView() {
    const state = history.state?.cookbook;
    if (state?.view === "new") return this.create();
    if (!state?.key) return this.home();
    try {
      await this.open(state.key);
      if (state.view === "edit") this.edit(this.r);
      if (state.view === "cook") this.step(0);
    } catch (e) {
      await this.home();
      this.note(e.message);
    }
  }
  push(view, key) {
    if (this.$("#search")) this.listY = this.scrollTop;
    history.pushState(
      { ...history.state, cookbook: { view, key } },
      "",
      location.href,
    );
  }
  back() {
    if (this.goingBack) return;
    if (!history.state?.cookbook) return this.home();
    this.goingBack = true;
    history.back();
  }
  set hass(h) {
    this.h = h;
    if (!this.started) {
      this.started = true;
      this.path = location.pathname;
      this.showHistoryView().catch((e) => {
        this.started = false;
        this.note(e.message);
      });
    }
  }
  call(op, data = {}) {
    return this.h.callWS({ type: "ha_cooking/book", op, ...data });
  }
  note(v) {
    this.$("#notice").textContent = v;
    clearTimeout(this.timeout);
    this.timeout = setTimeout(() => (this.$("#notice").textContent = ""), 5500);
  }
  page(html, actions = null) {
    this.lastY = 0;
    this.scrollTop = 0;
    const head =
      actions === null
        ? `<button class="flat" id="menu" aria-label="Меню">${icon("menu")}</button><strong>Кулинарная книга</strong>`
        : `<button class="flat" id="back" aria-label="Назад">${icon("arrow-left")} Назад</button>`;
    const options =
      actions ??
      `<button id="export">${icon("download-outline")} Выгрузить книгу</button><label>${icon("upload-outline")} Загрузить JSON<input id="import" hidden type="file" accept=".json"></label>`;
    this.$("main").innerHTML =
      `<header>${head}<div class="space"></div>${options ? `<div class="pop"><button id="more" class="flat" aria-label="Действия" aria-expanded="false">${icon("dots-vertical")}</button><div hidden>${options}</div></div>` : ""}</header>${html}`;
  }
  async home() {
    this.book = (await this.call("list")).reverse();
    this
      .page(`<div class="tools"><input id="search" type="search" placeholder="Блюдо, продукт или тег"></div>
<div class="row"><button id="all">Все · ${this.book.length}</button><button id="fav">${icon("heart-outline")} Избранное</button></div><section></section>
<button id="add" class="primary">${icon("plus")} Добавить</button>`);
    this.$("#import").onchange = (e) => {
      this.closeMenu();
      this.restore(e.target.files[0]).catch((e) => this.note(e.message));
    };
    this.$("#search").value = this.q || "";
    this.$("#search").oninput = (e) => {
      this.q = e.target.value;
      this.cards();
    };
    this.cards();
    this.scrollTop = this.lastY = this.listY || 0;
  }
  cards() {
    this.$("#fav").className = this.fav ? "soft" : "flat";
    this.$("#all").className = this.fav ? "flat" : "soft";
    const list = this.book.filter(
      (r) =>
        (!this.fav || r.favorite) &&
        (this.q || "")
          .toLowerCase()
          .split(/\s+/)
          .every((q) =>
            [r.title, r.ingredients, r.tags]
              .join(" ")
              .toLowerCase()
              .includes(q),
          ),
    );
    this.$("section").innerHTML = list.length
      ? `<div class="grid">${list.map((r) => `<div class="tile"><button class="card" data-key="${r.id}"><span class="cover">${r.photo ? '<img alt="">' : art}</span><b>${esc(r.title)}</b><small>${r.minutes ? r.minutes + " мин · " : ""}Порций — ${r.portions} ${esc(r.tags)}</small></button><button class="quick" data-star="${r.id}" aria-pressed="${r.favorite}" aria-label="${r.favorite ? "Убрать из избранного" : "В избранное"}">${icon(r.favorite ? "heart" : "heart-outline")}</button></div>`).join("")}</div>`
      : `<div class="empty">${art}<h2>${this.book.length ? "Нет подходящих рецептов" : "С чего начнём?"}</h2><p>${this.book.length ? "Измените запрос или фильтр" : "Запишите любимое блюдо или загрузите фото для ИИ"}</p>${this.book.length ? '<button id="reset" class="primary">Сбросить</button>' : ""}</div>`;
    this.observer?.disconnect();
    this.observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries)
        if (isIntersecting) {
          this.observer.unobserve(target);
          this.call("photo", { key: target.closest("button").dataset.key })
            .then((src) => (target.src = src))
            .catch(() => {});
        }
    });
    this.root
      .querySelectorAll(".cover img")
      .forEach((img) => this.observer.observe(img));
  }

  create() {
    this.edit({
      title: "",
      photo: "",
      minutes: 0,
      portions: 2,
      ingredients: "",
      steps: "",
      tags: "",
      favorite: false,
    });
  }
  edit(r) {
    this.r = r;
    this.photo = r.photo;
    this.inputImage = "";
    this.page(
      `<div class="sheet"><h1>${r.id ? "Редактирование" : "Новый рецепт"}</h1>
<details><summary>✦ Рецепт по фото или тексту</summary><label>Фото блюда или страницы рецепта<input id="scan" type="file" accept="image/*"></label><img class="hero" hidden id="scanPreview"><button id="removeScan" hidden>Убрать снимок</button><textarea id="source" maxlength="8000" rows="5" placeholder="Вставьте текст рецепта или оставьте пустым для обработки полей ниже"></textarea><p>Снимок для ИИ и текст будут отправлены в OpenAI через Codex MCP. Результат заменит поля формы. По фото блюда состав и граммовки приблизительные. Проверьте результат.</p><button class="primary" id="ai">✦ Составить рецепт</button></details>
<label>Название<input id="title" maxlength="120" value="${esc(r.title)}"></label>
<img class="hero" id="preview" alt="" ${this.photo ? 'src="' + this.photo + '"' : "hidden"}>
<label>Обложка<input type="file" accept="image/*" id="file"></label><button id="clear" ${this.photo ? "" : "hidden"}>Убрать фото</button>
<div class="split"><label>Порции<input id="portions" type="number" min="1" max="999" value="${r.portions}"></label><label>Минуты<input id="minutes" type="number" min="0" max="99999" value="${r.minutes}"></label></div>
<label>Ингредиенты · количество в начале строки<textarea rows="6" maxlength="20000" id="ingredients" placeholder="200 г муки&#10;2 яйца">${esc(r.ingredients)}</textarea></label>
<h2>Приготовление</h2><div id="steps"></div><button class="soft" id="addStep">＋ Добавить шаг</button>
<label>Теги<input maxlength="300" id="tags" placeholder="Ужин, паста" value="${esc(r.tags)}"></label>
<button class="primary" id="save">Сохранить</button></div>`,
      "",
    );
    this.bindPhoto(
      this.$("#file"),
      this.$("#preview"),
      this.$("#clear"),
      (v) => (this.photo = v),
    );
    this.bindPhoto(
      this.$("#scan"),
      this.$("#scanPreview"),
      this.$("#removeScan"),
      (v) => (this.inputImage = v),
      2000,
      1750000,
    );
    this.populate(lines(r.steps), r.pictures || []);
  }
  populate(steps, pics = []) {
    this.$("#steps").replaceChildren();
    if (!steps.length) steps = [""];
    steps.forEach((v, i) => this.addStep(v, pics[i] || ""));
  }
  addStep(value = "", photo = "") {
    const row = document.createElement("div");
    row.className = "instruction";
    row.innerHTML = `<div class="row"><strong></strong><button class="flat danger" data-drop="yes">Удалить</button></div><textarea aria-label="Инструкция" rows="3" maxlength="20000" placeholder="Что нужно сделать?"></textarea><img class="hero" hidden><label>Фото шага<input type="file" accept="image/*"></label><button data-clear="yes" hidden>Убрать фото</button>`;
    row.querySelector("textarea").value = value;
    const img = row.querySelector("img"),
      clear = row.querySelector("[data-clear]");
    if (photo) {
      img.src = photo;
      clear.hidden = img.hidden = false;
    }
    this.bindPhoto(
      row.querySelector("input"),
      img,
      clear,
      () => {},
      960,
      280000,
    );
    this.$("#steps").append(row);
    this.renumber();
  }
  renumber() {
    this.root
      .querySelectorAll(".instruction strong")
      .forEach((v, i) => (v.textContent = "Шаг " + (i + 1)));
  }
  bindPhoto(input, img, clear, set, size = 1280, limit = 700000) {
    clear.onclick = () => {
      set("");
      input.value = "";
      img.removeAttribute("src");
      img.hidden = clear.hidden = true;
    };
    input.onchange = async () => {
      const file = input.files[0];
      if (!file) return;
      const save = this.$("#save"),
        ai = this.$("#ai");
      this.pending = (this.pending || 0) + 1;
      save.disabled = ai.disabled = input.disabled = true;
      try {
        const bitmap = await createImageBitmap(file);
        const canvas = document.createElement("canvas"),
          k = Math.min(1, size / Math.max(bitmap.width, bitmap.height));
        canvas.width = bitmap.width * k;
        canvas.height = bitmap.height * k;
        canvas
          .getContext("2d")
          .drawImage(bitmap, 0, 0, canvas.width, canvas.height);
        bitmap.close();
        for (let q = 0.86; q > 0.23; q -= 0.1) {
          const src = canvas.toDataURL("image/jpeg", q);
          if (src.length < limit && src.startsWith("data:image/jpeg;")) {
            if (img.isConnected) {
              set(src);
              img.src = src;
              img.hidden = clear.hidden = false;
            }
            return;
          }
        }
        throw Error();
      } catch {
        this.note("Не удалось обработать фото. Попробуйте другое изображение");
      } finally {
        input.disabled = false;
        save.disabled = ai.disabled = --this.pending > 0;
      }
    };
  }
  async archive() {
    const recipes = [];
    for (const r of await this.call("list"))
      recipes.push(await this.call("get", { key: r.id }));
    const a = document.createElement("a");
    a.download = "recipes-" + new Date().toISOString().slice(0, 10) + ".json";
    a.href = URL.createObjectURL(
      new Blob([JSON.stringify({ version: 1, recipes })], {
        type: "application/json",
      }),
    );
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 30000);
  }
  async restore(file) {
    if (!file) return;
    const data = JSON.parse(await file.text());
    if (data.version !== 1 || !Array.isArray(data.recipes))
      throw Error("Неверный архив");
    if (
      !confirm(
        "Добавить рецепты из архива? Существующие записи с тем же ID будут пропущены.",
      )
    )
      return;
    const ids = new Set((await this.call("list")).map((r) => r.id));
    let count = 0;
    try {
      for (const { id, rev, ...recipe } of data.recipes) {
        if (ids.has(id)) continue;
        if (new Blob([JSON.stringify(recipe)]).size > 3500000)
          throw Error("Слишком большой рецепт");
        await this.call("save", { recipe, restore_id: id });
        ids.add(id);
        count++;
      }
    } finally {
      await this.home();
    }
    this.note("Добавлено рецептов — " + count);
  }
  read() {
    const rows = [...this.root.querySelectorAll(".instruction")].filter((row) =>
      row.querySelector("textarea").value.trim(),
    );
    const pictures = rows.map(
      (row) => row.querySelector("img").getAttribute("src") || "",
    );
    if (pictures.join("").length > 2500000)
      throw Error(
        "Слишком много фото для одного рецепта. Уменьшите их размер.",
      );
    const r = {
      ...this.r,
      photo: this.photo,
      pictures,
      steps: rows
        .map((row) =>
          row
            .querySelector("textarea")
            .value.trim()
            .replace(/[\r\n]+/g, " "),
        )
        .join("\n"),
    };
    for (const k of ["title", "ingredients", "tags", "minutes", "portions"]) {
      const input = this.$("#" + k);
      if (!input.reportValidity()) throw Error("Проверьте поля");
      r[k] = input.type === "number" ? input.valueAsNumber : input.value.trim();
    }
    return r;
  }
  async ai(b) {
    const before = this.read();
    const text =
      this.$("#source").value.trim() ||
      (this.inputImage ? "Составь рецепт по фотографии" : "") ||
      [
        before.title,
        before.ingredients,
        before.steps,
        before.tags,
        "Порций " + before.portions,
        "Минут " + before.minutes,
      ].join("\n");
    if (text.length > 8000)
      return this.note("Сократите текст до 8000 символов");
    b.textContent = "Оформляю…";
    try {
      const raw = await this.call(
        "ai",
        this.inputImage ? { text, image: this.inputImage } : { text },
      );
      if (!b.isConnected) return;
      const data = JSON.parse(
        raw.slice(raw.indexOf("{"), raw.lastIndexOf("}") + 1),
      );
      if (
        !data.title ||
        !Array.isArray(data.ingredients) ||
        !Array.isArray(data.steps)
      )
        throw Error("ИИ не вернул рецепт");
      if (
        !confirm(
          "Заменить поля и шаги вместе с фото шагов рецептом «" +
            data.title +
            "»?",
        )
      )
        return;
      for (const k of [
        "title",
        "ingredients",
        "steps",
        "tags",
        "minutes",
        "portions",
      ]) {
        if (k === "steps") {
          this.populate(data.steps);
          continue;
        }
        let v = data[k];
        if (Array.isArray(v)) v = v.join("\n");
        if (typeof v === "string" || Number.isFinite(v))
          this.$("#" + k).value = v;
      }
      this.note("Сверьте продукты и шаги перед сохранением");
    } finally {
      b.textContent = "✦ Составить рецепт";
    }
  }
  async open(key) {
    const r = (this.r = await this.call("get", { key }));
    const lists = Object.values(this.h.states).filter(
      (s) =>
        s.entity_id.startsWith("todo.") &&
        s.attributes.supported_features & 1 &&
        s.state !== "unavailable",
    );
    const target =
      lists.find((s) => s.entity_id === localStorage.getItem("cooking-list")) ||
      lists.find((s) => s.entity_id === "todo.ha_shopping");
    this.page(
      `<div class="sheet">
${r.photo ? `<img class="hero" alt="" src="${r.photo}">` : ""}
<h1>${esc(r.title)}</h1><p>${r.minutes ? r.minutes + " мин · " : ""}${esc(r.tags)}</p>
<div class="row"><h2>Ингредиенты</h2><div class="space"></div><button id="minus">−</button><span id="count">${r.portions}</span><button id="plus">+</button></div>
<small>Снимите отметки с продуктов, которые уже есть дома.</small>
<div id="items">${lines(r.ingredients)
        .map(
          () =>
            '<label class="check"><input type="checkbox" checked><span></span></label>',
        )
        .join("")}</div>
${lists.length ? `<select aria-label="Список покупок" id="list"><option value="">Выберите список</option>${lists.map((s) => `<option value="${esc(s.entity_id)}" ${s === target ? "selected" : ""}>${esc(s.attributes.friendly_name || s.entity_id)}</option>`).join("")}</select><button class="primary" id="buy">${icon("cart-plus")} Добавить в список покупок</button>` : "<p>Добавьте интеграцию «Покупки и дела» в настройках Home Assistant.</p>"}
<h2>Приготовление</h2><div>${lines(r.steps)
        .map(
          (s, i) =>
            `<div class="step"><b>${i + 1}</b><div>${esc(s)}${r.pictures?.[i] ? `<img class="hero" alt="Шаг ${i + 1}" src="${r.pictures[i]}">` : ""}</div></div>`,
        )
        .join("")}</div>
<button id="cook" class="soft">Готовить по шагам</button></div>`,
      `<button id="edit">${icon("pencil-outline")} Редактировать</button><button id="heart">${icon(r.favorite ? "heart" : "heart-outline")} ${r.favorite ? "Убрать из избранного" : "В избранное"}</button><button id="delete" class="danger">${icon("trash-can-outline")} Удалить</button>`,
    );
    this.scale(r.portions);
  }
  scale(n) {
    this.$("#count").textContent = n;
    const items = lines(this.r.ingredients);
    this.root.querySelectorAll("#items span").forEach(
      (s, i) =>
        (s.textContent = items[i].replace(
          /^(\d+(?:[.,]\d+)?)\s+(?!\d|[-–—])/,
          (all, num) =>
            n === this.r.portions
              ? all
              : (
                  (Number(num.replace(",", ".")) * n) /
                  this.r.portions
                ).toLocaleString("ru", {
                  maximumFractionDigits: 3,
                  useGrouping: false,
                }) + " ",
        )),
    );
  }
  async buy() {
    const entity_id = this.$("#list").value;
    if (!entity_id) return this.note("Выберите список");
    localStorage.setItem("cooking-list", entity_id);
    const checked = [...this.root.querySelectorAll("#items input:checked")];
    let count = 0;
    for (const box of checked) {
      try {
        await this.h.callService("todo", "add_item", {
          entity_id,
          item: box.nextElementSibling.textContent,
        });
        box.checked = false;
        count++;
      } catch (e) {
        return this.note("Добавлено " + count + ". Ошибка — " + e.message);
      }
    }
    this.note(count ? "Добавлено в список — " + count : "Выберите продукты");
  }
  step(i) {
    const steps = lines(this.r.steps);
    this.index = i;
    this.page(
      `<div class="sheet"><p>${esc(this.r.title)} · Шаг ${i + 1} из ${steps.length}</p>${this.r.pictures?.[i] ? `<img class="hero" src="${this.r.pictures[i]}">` : ""}<h1>${esc(steps[i])}</h1><div class="row">${i ? '<button id="prev">Назад</button>' : ""}<button class="primary" id="next">${i + 1 === steps.length ? "Готово" : "Далее"}</button></div><label>Таймер, мин<input type="number" id="duration" min="1" max="1440" value="5"></label><button id="timer">Запустить таймер</button><h2 id="clock"></h2></div>`,
      "",
    );
    this.tick();
  }
  tick() {
    const el = this.$("#clock");
    if (!this.until) return;
    const s = Math.ceil((this.until - Date.now()) / 1000);
    if (s <= 0) {
      clearInterval(this.interval);
      this.until = null;
      this.note("Время вышло!");
      if (el) el.textContent = "Время вышло!";
    } else if (el)
      el.textContent =
        Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
  }
  async action(b) {
    if (b.dataset.key) {
      this.push("detail", b.dataset.key);
      return this.showHistoryView();
    }
    if (b.dataset.star) {
      const key = b.dataset.star;
      const r = await this.call("get", { key });
      r.favorite = !r.favorite;
      await this.call("save", { recipe: r });
      if (b.isConnected) {
        this.book.find((x) => x.id === key).favorite = r.favorite;
        this.cards();
      }
      return;
    }
    if (b.dataset.drop) {
      b.closest(".instruction").remove();
      return this.renumber();
    }
    switch (b.id) {
      case "addStep":
        return this.addStep();
      case "export":
        return this.archive();
      case "menu":
        this.dispatchEvent(
          new CustomEvent("hass-toggle-menu", {
            bubbles: true,
            composed: true,
          }),
        );
        break;
      case "fav":
      case "all":
        this.fav = b.id === "fav";
        return this.cards();
      case "reset":
        this.q = "";
        this.fav = false;
        return this.home();
      case "more": {
        const menu = this.$(".pop>div");
        menu.hidden = !menu.hidden;
        b.setAttribute("aria-expanded", String(!menu.hidden));
        return;
      }
      case "back":
        return this.back();
      case "add":
        this.push("new");
        return this.create();
      case "edit":
        this.push("edit", this.r.id);
        return this.edit(this.r);
      case "ai":
        return this.ai(b);
      case "clear":
        this.photo = "";
        this.$("#preview").hidden = b.hidden = true;
        this.$("#file").value = "";
        break;
      case "save":
      case "heart": {
        const recipe =
          b.id === "save"
            ? this.read()
            : { ...this.r, favorite: !this.r.favorite };
        if (!recipe.title || !recipe.ingredients || !recipe.steps)
          return this.note("Заполните название, продукты и шаги");
        const key = await this.call("save", { recipe });
        if (!b.isConnected) return;
        if (b.id === "heart") {
          this.r.favorite = recipe.favorite;
          this.r.rev++;
          b.innerHTML =
            icon(recipe.favorite ? "heart" : "heart-outline") +
            (recipe.favorite ? " Убрать из избранного" : " В избранное");
          return;
        }
        if (recipe.id) return this.back();
        history.replaceState(
          { ...history.state, cookbook: { view: "detail", key } },
          "",
          location.href,
        );
        return this.open(key);
      }
      case "delete":
        if (
          confirm(
            "Вы уверены, что хотите удалить рецепт «" + this.r.title + "»?",
          )
        ) {
          await this.call("delete", { key: this.r.id, rev: this.r.rev });
          return this.back();
        }
        break;
      case "minus":
      case "plus":
        return this.scale(
          Math.min(
            999,
            Math.max(
              1,
              Number(this.$("#count").textContent) + (b.id === "plus" ? 1 : -1),
            ),
          ),
        );
      case "buy":
        return this.buy();
      case "cook":
        this.push("cook", this.r.id);
        return this.step(0);
      case "prev":
        return this.step(this.index - 1);
      case "next":
        if (this.index + 1 < lines(this.r.steps).length)
          return this.step(this.index + 1);
        return this.back();
      case "timer": {
        const n = this.$("#duration").valueAsNumber;
        if (!Number.isInteger(n) || n < 1 || n > 1440)
          return this.note("Введите от 1 до 1440 минут");
        clearInterval(this.interval);
        this.until = Date.now() + n * 60000;
        this.tick();
        this.interval = setInterval(() => this.tick(), 1000);
      }
    }
  }
}
if (!customElements.get("family-cookbook"))
  customElements.define("family-cookbook", Cookbook);
