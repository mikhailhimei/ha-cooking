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
:host{display:grid;grid-template-rows:auto minmax(0,1fr);grid-template-columns:minmax(0,1fr);height:100%;max-height:100dvh;overflow:hidden;color:var(--primary-text-color,#23372c);background:var(--primary-background-color,#faf9f5);font:16px/1.5 system-ui;--paper:var(--card-background-color,white);--green:#285a43;--soft:color-mix(in srgb,#69a47d 14%,var(--paper));--line:var(--divider-color,#deded7)}
*{box-sizing:border-box}main,#bar{max-width:1120px;width:100%;margin:auto;padding:0 5%}main{padding-bottom:90px}header,.row,button,label.check{display:flex;align-items:center;gap:10px}header{justify-content:space-between;margin-bottom:32px}.row{flex-wrap:wrap}h1,h2,p{margin:0}h1{font:600 clamp(32px,5vw,48px)/1.14 Georgia,serif;letter-spacing:-1px}h2{font-size:21px}p,small{color:var(--secondary-text-color,#646c64)}button,input,textarea,select{color:inherit;font:inherit;border:none;background:var(--paper);padding:12px 15px;border-radius:14px;min-width:0}button{font-weight:550;cursor:pointer;justify-content:center;font-size:15px}button:hover{filter:brightness(.94)}button:disabled{opacity:.55;cursor:wait}.primary{background:var(--green);color:white}.flat{background:none;padding:9px}.soft{background:var(--soft)}.danger{color:#d65c47}input:not([type=checkbox]),textarea,select{width:100%;border:1px solid var(--line)}textarea{resize:vertical}input[type=checkbox]{accent-color:var(--green);height:20px;width:20px;flex:none}.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(255px,100%),1fr));gap:20px;margin-top:22px}.card{display:block;text-align:left;border:1px solid var(--line);padding:0;overflow:hidden;border-radius:22px;position:relative}.cover{background:#f3e8cf;height:190px;display:block}.cover img,img.hero{width:100%;height:100%;object-fit:cover;display:block}.card b,.card small{display:block;margin:14px 18px;overflow-wrap:anywhere}.card b{font:600 23px Georgia}.card small{font:14px system-ui}.empty{text-align:center;padding:5vh 0}.empty svg{max-width:320px}.empty button{margin:20px auto}.empty p{margin-top:8px}.sheet{max-width:760px;margin:auto;display:grid;gap:20px;overflow-wrap:anywhere}.sheet>*{min-width:0}.instruction img.hero,.step img.hero{object-fit:contain}.instruction{margin-bottom:20px}.instruction img,.step img{margin-top:12px;object-fit:contain}.sheet label{display:grid;gap:6px;font-weight:550}.sheet input,.sheet textarea{font-weight:400}.split{display:grid;grid-template-columns:1fr 1fr;gap:14px}img.hero{height:auto;max-height:380px;border-radius:22px}.sheet label.check{display:flex;padding:10px 0;border-bottom:1px solid var(--line);font-weight:400!important}.step{display:flex;gap:15px;padding:15px 0;white-space:pre-wrap}.step b{background:var(--soft);border-radius:50%;min-width:34px;height:34px;display:grid;place-items:center}details{background:var(--soft);border-radius:16px;padding:16px}summary{cursor:pointer;font-weight:600}details>*{margin:8px 0}#notice{position:fixed;bottom:24px;left:50%;transform:translateX(-50%);background:#203c30;color:white;border-radius:16px;padding:14px 22px;width:max-content;max-width:90%;z-index:10}#notice:empty,[hidden]{display:none!important}ha-icon{--mdc-icon-size:21px}#search{flex:1;min-width:140px}.tools{margin:24px 0 14px}.space{flex:1}@media(max-width:550px){main,#bar{padding-inline:16px}header{margin-bottom:20px}.grid{gap:14px}.tools button{padding:12px}.tools span{display:none}}
`;
const layout = `
#content{overflow:auto;overscroll-behavior-x:contain;touch-action:pan-y pinch-zoom;overflow-anchor:none}
header{position:relative;z-index:4;background:var(--primary-background-color,#faf9f5);padding:14px 0;margin-bottom:4px}
header strong{font:600 24px Georgia}
header .flat{padding:11px}
.tools{margin:0 0 12px}
#bar>.row{padding-bottom:8px}
#search{padding:15px 18px;width:100%}
#add{position:fixed;bottom:calc(24px + env(safe-area-inset-bottom));left:50%;translate:-50% 0;width:max-content;border-radius:40px;padding:16px 23px;box-shadow:0 6px 22px #152f2333;z-index:3;transition:transform .22s,opacity .22s}
#add.away{transform:translateY(calc(120% + 60px + env(safe-area-inset-bottom)));opacity:0;pointer-events:none}
.tile{position:relative}.card{width:100%;height:100%}.quick{position:absolute;right:12px;top:12px;border-radius:50%;background:#fffffff2;color:#254832;box-shadow:0 2px 10px #0001}
.quick[aria-pressed=true]{color:#c74346}
.pop{position:relative}
.pop>div{position:absolute;right:0;top:100%;background:var(--paper);padding:6px;box-shadow:0 6px 32px #0002;border:1px solid var(--line);border-radius:18px;width:max-content}
.pop>div>*{justify-content:flex-start;width:100%;display:flex;align-items:center;padding:13px;gap:10px;cursor:pointer;font-size:15px}
#cook{position:fixed;bottom:calc(20px + env(safe-area-inset-bottom));left:50%;transform:translateX(-50%);width:max-content;max-width:94%;padding:16px 24px;border-radius:32px;box-shadow:0 6px 24px #12281833;z-index:3}
.cooking{padding-bottom:calc(16px + env(safe-area-inset-bottom))}
.cooking p{margin:0}
.cooking .direction{color:inherit;font-weight:500;font-size:clamp(18px,2vw,21px);line-height:1.55}
.cooking details{background:transparent;padding:0}
.header-title{position:absolute;left:50%;transform:translateX(-50%);font-weight:600;font-variant-numeric:tabular-nums}
.cooking summary{cursor:pointer;padding:14px 0;font-weight:600}
.cooking ul{margin:0 0 16px;padding-left:22px}
.cooking li+li{margin-top:6px}
.cooking img.hero{object-fit:contain}
.step-nav{position:fixed;bottom:0;left:0;right:0;z-index:3;background:var(--paper);border-top:1px solid var(--line);padding:12px 16px calc(12px + env(safe-area-inset-bottom))}
.step-nav .row{max-width:760px;margin:auto}
.instruction [data-move]{width:40px;height:40px;font-size:20px}
.instruction [data-move]:disabled{cursor:default;opacity:.35}
.step-nav button{flex:1;min-height:46px}
#prep{scroll-margin:20px}.sheet:has(#prep){padding-bottom:60px}
#launchAI{border-radius:24px;padding:10px 17px}
#parts,.ingredients{display:grid;gap:10px}
.part{display:grid;grid-template-columns:minmax(0,1.45fr) minmax(0,1fr) 38px;gap:7px;align-items:center}
.part input{padding:12px 9px}
.part button{padding:10px 0}
.part.head{font-size:14px;font-weight:600}
dialog{color:inherit;background:var(--paper);width:min(640px,100%);max-width:100%;max-height:90dvh;overscroll-behavior:contain;margin:auto auto 0;padding:16px 20px calc(24px + env(safe-area-inset-bottom));border:0;border-radius:26px 26px 0 0}
dialog::backdrop{background:#12231a66}
dialog:before{content:"";display:block;width:40px;height:4px;border-radius:6px;background:var(--line);margin:0 auto 14px}
dialog section{display:grid;gap:14px}dialog section>*{min-width:0}dialog p{font-size:14px}
dialog [role=alert]{color:var(--error-color,#bc3838)}
:host(:has(dialog[open])) #content{overflow:hidden}
#coverButton,#ai,#save{min-height:50px}
#preview{max-height:320px}
#actionsSheet .choices{display:grid;gap:4px}
#actionsSheet .choices button{justify-content:flex-start;padding:16px 10px;width:100%}
#actionsSheet h2{margin-bottom:10px}
#actionsSheet .soft{margin-top:12px;width:100%}
@media(prefers-reduced-motion:no-preference){
 #actionsSheet[open]{animation:slideUp .2s ease-out}
 @keyframes slideUp{from{transform:translateY(100%)}to{transform:translateY(0)}}
}
#notice{z-index:5;bottom:100px}
@media(max-width:550px){header strong{font-size:21px}.sheet h1{font-size:32px}}
`;
class Cookbook extends HTMLElement {
  constructor() {
    super();
    this.root = this.attachShadow({ mode: "open" });
    this.$ = (s) => this.root.querySelector(s);
    this.root.innerHTML = `<style>${css}${layout}</style><div id="bar"></div><div id="content"><main></main></div><div role="status" id="notice"></div>`;
    this.content = this.$("#content");
    this.content.addEventListener("scroll", () => {
      this.updateCook();
      const y = Math.max(0, this.content.scrollTop);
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
      if (this.$("#actionsSheet[open]")) {
        history.pushState(this.sheetState, "", location.href);
        this.closeMenu();
        return;
      }
      if (this.$("#save") && !this.leaving) {
        const modal = this.$("dialog[open]");
        if (modal || this.dirty() || this.pending || this.saving) {
          this.push(this.r.id ? "edit" : "new", this.r.id);
          this.back();
          return;
        }
      }
      this.leaving = false;
      this.showHistoryView().catch((e) => this.note(e.message));
    };
    this.root.addEventListener("keydown", (e) => {
      if (e.key === "Escape") this.closeMenu();
    });
    this.root.addEventListener("click", (e) => {
      if (e.target.id === "actionsSheet") {
        if (e.clientY < e.target.getBoundingClientRect().top) this.closeMenu();
        return;
      }
      if (
        !e.target.closest("#more") &&
        (e.target.closest("button") || !e.target.closest("#actionsSheet"))
      )
        this.closeMenu();
      const b = e.target.closest("button");
      if (!b) return;
      if (b.dataset.move) {
        const row = b.closest(".instruction");
        if (b.dataset.move === "up") row.previousElementSibling?.before(row);
        else row.nextElementSibling?.after(row);
        this.renumber();
        const focus = b.disabled ? row.querySelector("[data-move]:enabled") : b;
        focus?.focus({ preventScroll: true });
        row.querySelector(".row").scrollIntoView({ block: "nearest" });
        return;
      }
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
    this.prepObserver?.disconnect();
  }
  mobileMenu(trigger) {
    if (!matchMedia("(max-width: 700px)").matches) return false;
    const sheet = this.$("#actionsSheet");
    const choices = sheet.querySelector(".choices");
    const pop = this.$(".pop>div");
    if (pop) choices.replaceChildren(...pop.children);
    this.sheetState = history.state;
    sheet.onclose = () => {
      if (pop) pop.append(...choices.children);
      trigger.setAttribute("aria-expanded", "false");
    };
    trigger.setAttribute("aria-expanded", "true");
    sheet.showModal();
    return true;
  }
  closeMenu() {
    this.$("#actionsSheet[open]")?.close();
    const pop = this.$(".pop>div");
    if (pop) {
      pop.hidden = true;
      this.$("#more").setAttribute("aria-expanded", "false");
    }
  }
  async showHistoryView() {
    const state = history.state?.cookbook;
    if (state?.view === "transfer") return this.transfer();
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
    if (this.$("#search")) this.listY = this.content.scrollTop;
    history.pushState(
      { ...history.state, cookbook: { view, key } },
      "",
      location.href,
    );
  }
  dirty() {
    return this.$("#save") && this.initial !== this.snapshot();
  }
  snapshot() {
    const fields = [
      ...this.root.querySelectorAll(
        ".editor input:not([type=file]),.editor textarea",
      ),
    ].map((el) => el.value);
    const photos = [...this.root.querySelectorAll(".editor img")].map((el) =>
      el.getAttribute("src"),
    );
    return JSON.stringify([fields, photos]);
  }
  back(force = false) {
    const modal = this.$("dialog[open]");
    if (modal) {
      modal.close();
      return;
    }
    if (!force && this.$("#save")) {
      if (this.pending || this.saving)
        return this.note("Дождитесь завершения операции");
      if (this.dirty()) return this.$("#leave").showModal();
    }
    this.leaving = true;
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
    const error = this.$("dialog[open] [role=alert]");
    if (error) {
      error.textContent = v;
      return;
    }
    this.$("#notice").textContent = v;
    clearTimeout(this.timeout);
    this.timeout = setTimeout(() => (this.$("#notice").textContent = ""), 5500);
  }
  page(html, actions = null) {
    this.prepObserver?.disconnect();
    this.lastY = 0;
    this.content.scrollTop = 0;
    const head =
      actions === null
        ? `<button class="flat" id="menu" aria-label="Меню">${icon("menu")}</button><strong>Кулинарная книга</strong>`
        : `<button class="flat" id="back" aria-label="Назад">${icon("arrow-left")}</button>`;
    const options = actions || "";
    const transfer =
      actions === null
        ? `<button id="transfer" aria-label="Действия с книгой" class="flat">${icon("dots-vertical")}</button>`
        : actions === "ai"
          ? `<button class="soft" id="launchAI">${icon("creation")} ИИ</button>`
          : "";
    this.$("#bar").innerHTML =
      `<header>${head}<div class="space"></div>${transfer || (options ? `<div class="pop"><button id="more" class="flat" aria-label="Действия" aria-expanded="false">${icon("dots-vertical")}</button><div hidden>${options}</div></div>` : "")}</header>`;
    this.$("main").innerHTML = html;
    if (actions === null || this.$("#more")) {
      const book = actions === null;
      this.$("main").insertAdjacentHTML(
        "beforeend",
        `
        <dialog id="actionsSheet" aria-labelledby="sheetTitle">
          <h2 id="sheetTitle">${book ? "Данные книги" : "Действия с рецептом"}</h2>
          <div class="choices">${
            book
              ? `
            <button id="export">${icon("download-outline")} Скачать всё</button>
            <button id="upload">${icon("upload-outline")} Загрузить из JSON</button>`
              : ""
          }
          </div>
          <button class="soft" id="cancelMenu">Отмена</button>
        </dialog>${book ? '<input id="import" hidden type="file" accept=".json">' : ""}`,
      );
      if (book) this.bindImport();
    }
  }
  async home() {
    this.book = (await this.call("list")).reverse();
    this.page(`<section></section>
<button id="add" class="primary">${icon("plus")} Добавить</button>`);
    this.$("#bar").insertAdjacentHTML("beforeend", `<div class="tools"><input id="search" type="search" placeholder="Блюдо, продукт или тег"></div>
<div class="row"><button id="all">Все · ${this.book.length}</button><button id="fav">${icon("heart-outline")} Избранное</button></div>`);
    this.$("#search").value = this.q || "";
    this.$("#search").oninput = (e) => {
      this.q = e.target.value;
      this.content.scrollTop = 0;
      this.cards();
    };
    this.cards();
    this.content.scrollTop = this.lastY = this.listY || 0;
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
      `<div class="sheet editor"><h1>${r.id ? "Редактирование" : "Новый рецепт"}</h1>
<label>Название<input id="title" maxlength="120" value="${esc(r.title)}"></label>
<img class="hero" id="preview" alt="Обложка" ${this.photo ? 'src="' + this.photo + '"' : "hidden"}>
<input type="file" accept="image/*" id="file" hidden>
<button id="coverButton" class="soft">${icon("image-outline")}${this.photo ? "Сменить обложку" : "Загрузить обложку"}</button>
<div class="split"><label>Порции<input required id="portions" type="number" min="1" max="999" value="${r.portions}"></label><label>Минуты<input required id="minutes" type="number" min="0" max="99999" value="${r.minutes}"></label></div>
<div class="ingredients"><h2>Ингредиенты</h2><div class="part head"><span>Ингредиент</span><span>Количество</span></div><div id="parts"></div><button class="soft" id="addPart">＋ Добавить ингредиент</button></div>
<h2>Приготовление</h2><div id="steps"></div><button class="soft" id="addStep">＋ Добавить шаг</button>
<label>Теги<input maxlength="300" id="tags" placeholder="Ужин, паста" value="${esc(r.tags)}"></label>
<button class="primary" id="save">Сохранить</button></div>
<dialog id="assistant" aria-label="Создание рецепта"><section>
<div class="row"><h2>Рецепт с ИИ</h2><div class="space"></div><button class="flat" id="closeAI" aria-label="Закрыть">✕</button></div>
<label>Ссылка на рецепт<input id="recipeUrl" type="url" placeholder="https://m.povar.ru/recipes/…" autocapitalize="none" spellcheck="false" maxlength="2048"></label>
<textarea id="source" maxlength="8000" rows="5" placeholder="Вставьте рецепт или опишите блюдо"></textarea>
<input id="scan" type="file" hidden accept="image/*"><button id="pickScan" class="soft">${icon("camera-outline")} Загрузить фото или скриншот</button>
<img class="hero" hidden id="scanPreview"><button id="removeScan" hidden>Убрать снимок</button>
<p>Текст рецепта с сайта, ваш текст и выбранное фото отправятся в OpenAI через Codex MCP. Результат заменит поля и шаги. Проверьте примерные количества перед сохранением.</p>
<div role="alert"></div><button class="primary" id="ai">Генерировать</button></section></dialog>
<dialog id="leave"><section><h2>Сохранить изменения?</h2><button id="saveExit" class="primary">Сохранить</button><button class="danger" id="discard">Не сохранять</button><button id="stay">Продолжить редактирование</button></section></dialog>`,
      "ai",
    );
    this.leaving = false;
    this.bindPhoto(this.$("#file"), this.$("#preview"), null, (v) => {
      this.photo = v;
      this.$("#coverButton").innerHTML =
        icon("image-outline") + " Сменить обложку";
    });
    this.setParts(r.parts || lines(r.ingredients));
    this.bindPhoto(
      this.$("#scan"),
      this.$("#scanPreview"),
      this.$("#removeScan"),
      (v) => (this.inputImage = v),
      2000,
      1750000,
    );
    this.populate(lines(r.steps), r.pictures || []);
    this.initial = this.snapshot();
  }
  setParts(parts) {
    this.$("#parts").replaceChildren();
    for (const part of parts.length ? parts : [""]) this.addPart(part);
  }
  addPart(value = "") {
    let { name, qty } = value;
    if (typeof value === "string") {
      const match = value.match(
        /^(\d+(?:[.,/]\d+)?(?:\s*(?:кг|г|мл|мг|л|шт\.?|ст\.\s*л\.|ч\.\s*л\.|зубчик(?:а|ов)?|стакан(?:а|ов)?))?)\s+(.+)$/iu,
      );
      name = match ? match[2] : value;
      qty = match ? match[1] : "";
    }
    const row = document.createElement("div");
    row.className = "part";
    row.innerHTML = `<input class="name" aria-label="Ингредиент" placeholder="Мука" value="${esc(name)}"><input aria-label="Количество" class="qty" placeholder="200 г" value="${esc(qty)}"><button class="flat" data-remove="part" aria-label="Удалить ингредиент">${icon("close")}</button>`;
    this.$("#parts").append(row);
    return row;
  }
  populate(steps, pics = []) {
    this.$("#steps").replaceChildren();
    if (!steps.length) steps = [""];
    steps.forEach((v, i) => this.addStep(v, pics[i] || ""));
  }
  addStep(value = "", photo = "") {
    const row = document.createElement("div");
    row.className = "instruction";
    row.innerHTML = `<div class="row"><strong></strong>
      <button class="flat" data-move="up" aria-label="Переместить шаг вверх">↑</button>
      <button class="flat" data-move="down" aria-label="Переместить шаг вниз">↓</button>
      <button class="flat danger" data-drop="yes">Удалить</button></div><textarea aria-label="Инструкция" rows="3" maxlength="20000" placeholder="Что нужно сделать?"></textarea><img class="hero" hidden><label>Фото шага<input type="file" accept="image/*"></label><button data-clear="yes" hidden>Убрать фото</button>`;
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
    this.root.querySelectorAll(".instruction").forEach((row, i, rows) => {
      row.querySelector("strong").textContent = "Шаг " + (i + 1);
      row.querySelector('[data-move="up"]').disabled = i === 0;
      row.querySelector('[data-move="down"]').disabled = i === rows.length - 1;
    });
  }
  bindPhoto(input, img, clear, set, size = 1280, limit = 700000) {
    if (clear)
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
              img.hidden = false;
              if (clear) clear.hidden = false;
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
  transfer() {
    this.page(
      `<div class="sheet"><h1>Данные книги</h1><h2>Сохранить копию</h2><p>Один JSON-файл со всеми рецептами, обложками и фотографиями шагов.</p><button class="primary" id="export">${icon("download-outline")} Скачать всё</button><h2>Восстановить рецепты</h2><p>Записи с совпадающими идентификаторами будут пропущены.</p><button id="upload" class="soft">${icon("upload-outline")} Загрузить из JSON</button><input id="import" type="file" hidden accept=".json"></div>`,
      "",
    );
    this.bindImport();
  }
  bindImport() {
    this.$("#import").onchange = (e) => {
      const file = e.target.files[0];
      e.target.value = "";
      this.restore(file).catch((e) => this.note(e.message));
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
      if (this.$("#search")) await this.home();
      else this.back();
    }
    this.note("Добавлено рецептов — " + count);
  }
  read() {
    if (
      [...this.root.querySelectorAll(".instruction")].some(
        (row) =>
          row.querySelector("img").getAttribute("src") &&
          !row.querySelector("textarea").value.trim(),
      )
    )
      throw Error("Добавьте описание к шагу с фотографией");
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
    r.parts = [...this.root.querySelectorAll("#parts .part")]
      .map((row) => ({
        name: row.querySelector(".name").value.trim(),
        qty: row.querySelector(".qty").value.trim(),
      }))
      .filter((part) => part.name || part.qty);
    if (r.parts.some((part) => !part.name))
      throw Error("Укажите название ингредиента");
    r.ingredients = r.parts
      .map((part) => (part.qty + " " + part.name).trim())
      .join("\n");
    for (const k of ["title", "tags", "minutes", "portions"]) {
      const input = this.$("#" + k);
      if (!input.reportValidity()) throw Error("Проверьте поля");
      r[k] = input.type === "number" ? input.valueAsNumber : input.value.trim();
    }
    return r;
  }
  async ai(b) {
    const link = this.$("#recipeUrl");
    const url = link.value.trim();
    if (url && (!link.reportValidity() || !/^https?:\/\//i.test(url)))
      return this.note("Укажите полную ссылку на страницу рецепта");
    const before =
      url || this.inputImage || this.$("#source").value.trim()
        ? {}
        : this.read();
    const dialog = this.$("#assistant");
    this.$("#assistant [role=alert]").textContent = "";
    const request = (this.request = Symbol());

    const text = url
      ? this.$("#source").value.trim()
      : this.$("#source").value.trim() ||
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
    b.textContent = url ? "Читаю и оформляю рецепт…" : "Оформляю…";
    try {
      const raw = await this.call("ai", {
        text,
        ...(url ? { url } : {}),
        ...(this.inputImage ? { image: this.inputImage } : {}),
      });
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
      if (!dialog.open || this.request !== request) return;
      if (
        !data.ingredients.length ||
        !data.steps.length ||
        !data.steps.every((s) => typeof s === "string") ||
        !data.ingredients.every(
          (v) => typeof v === "string" || typeof v?.name === "string",
        )
      )
        throw Error("Проверьте исходный текст или фото");
      for (const k of [
        "title",
        "ingredients",
        "steps",
        "tags",
        "minutes",
        "portions",
      ]) {
        if (k === "ingredients") {
          this.setParts(data.ingredients);
          continue;
        }
        if (k === "steps") {
          this.populate(data.steps);
          continue;
        }
        let v = data[k];
        if (Array.isArray(v)) v = v.join("\n");
        if (typeof v === "string" || Number.isFinite(v))
          this.$("#" + k).value = v;
      }
      dialog.close();
      this.content.scrollTop = 0;
      this.note("Сверьте продукты и шаги перед сохранением");
    } finally {
      b.textContent = "Генерировать";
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
    const canCreate = this.h.services?.ha_to_do?.create_recipe_list;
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
${lists.length || canCreate ? `<select aria-label="Список покупок" id="list">${canCreate ? `<option value="new">Новый список · ${esc(r.title)}</option>` : '<option value="">Выберите список</option>'}${lists.map((s) => `<option value="${esc(s.entity_id)}" ${!canCreate && s === target ? "selected" : ""}>${esc(s.attributes.friendly_name || s.entity_id)}</option>`).join("")}</select><button class="primary" id="buy">${icon("cart-plus")} Добавить в список покупок</button>` : "<p>Добавьте интеграцию «Покупки и дела» в настройках Home Assistant.</p>"}
<h2 id="prep">Приготовление</h2><div>${lines(r.steps)
        .map(
          (s, i) =>
            `<div class="step"><b>${i + 1}</b><div>${esc(s)}${r.pictures?.[i] ? `<img class="hero" alt="Шаг ${i + 1}" src="${r.pictures[i]}">` : ""}</div></div>`,
        )
        .join("")}</div>
<button hidden id="cook" class="primary">${icon("chef-hat")} Готовить по рецепту</button></div>`,
      `<button id="edit">${icon("pencil-outline")} Редактировать</button><button id="heart">${icon(r.favorite ? "heart" : "heart-outline")} ${r.favorite ? "Убрать из избранного" : "В избранное"}</button><button id="delete" class="danger">${icon("trash-can-outline")} Удалить</button>`,
    );
    this.headerTitle("Рецепт");
    this.scale(r.portions);
    const prep = this.$("#prep");
    this.prepObserver = new IntersectionObserver(
      () => {
        if (prep.isConnected) this.updateCook();
      },
      { root: this.content },
    );
    this.prepObserver.observe(prep);
    this.updateCook();
  }
  updateCook() {
    const prep = this.$("#prep");
    if (prep)
      this.$("#cook").hidden =
        prep.getBoundingClientRect().top >= this.getBoundingClientRect().bottom;
  }
  scale(n) {
    this.$("#count").textContent = n;
    const items = lines(this.r.ingredients);
    this.scaledItems = items.map((item, i) => {
      const part = this.r.parts?.[i];
      const source = part ? part.qty : item;
      const scaled = source.replace(
        /^(\d+(?:[.,]\d+)?)(?=$|\s+(?!\s|\d|[-–—])|[а-яёa-z])/i,
        (num) =>
          n === this.r.portions
            ? num
            : (
                (Number(num.replace(",", ".")) * n) /
                this.r.portions
              ).toLocaleString("ru", {
                maximumFractionDigits: 3,
                useGrouping: false,
              }),
      );
      return part
        ? [part.name, scaled].filter(Boolean).join(" — ")
        : scaled;
    });
    this.root.querySelectorAll("#items span").forEach((span, i) => {
      span.textContent = this.scaledItems[i];
    });
  }
  async buy() {
    const entity_id = this.$("#list").value;
    if (!entity_id) return this.note("Выберите список");

    const checked = [...this.root.querySelectorAll("#items input:checked")];
    if (!checked.length) return this.note("Выберите продукты");
    if (entity_id === "new") {
      const result = await this.h.callWS({
        type: "call_service",
        domain: "ha_to_do",
        service: "create_recipe_list",
        return_response: true,
        service_data: {
          name: this.r.title,
          items: checked.map((box) => box.nextElementSibling.textContent),
        },
      });
      if (!checked[0].isConnected) return;
      checked.forEach((box) => (box.checked = false));
      history.pushState(
        null,
        "",
        "/ha-to-do?category=" + encodeURIComponent(result.response.category),
      );
      window.dispatchEvent(new CustomEvent("location-changed"));
      return;
    }
    localStorage.setItem("cooking-list", entity_id);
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
      `<div class="sheet cooking">
        <p>${esc(this.r.title)}</p>
        <details><summary>Ингредиенты</summary>
          <ul>${this.scaledItems.map(item => `<li>${esc(item)}</li>`).join("")}</ul>
        </details>
        ${this.r.pictures?.[i] ? `<img class="hero" src="${this.r.pictures[i]}" alt="">` : ""}
        <p class="direction">${esc(steps[i])}</p>
      </div>
      <nav class="step-nav" aria-label="Шаги приготовления"><div class="row">
        ${i ? '<button id="prev">Назад</button>' : ""}
        <button class="primary" id="next">${i + 1 === steps.length ? "Готово" : "Далее"}</button>
      </div></nav>`,
      "",
    );
    this.headerTitle(`${i + 1} из ${steps.length}`);
  }
  headerTitle(text) {
    const title = document.createElement("span");
    title.className = "header-title";
    title.textContent = text;
    this.$("header").append(title);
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
    if (b.dataset.remove) {
      b.closest(".part").remove();
      return;
    }
    if (b.dataset.drop) {
      b.closest(".instruction").remove();
      return this.renumber();
    }
    switch (b.id) {
      case "cancelMenu":
        return;
      case "transfer":
        if (this.mobileMenu(b)) return;
        this.push("transfer");
        return this.transfer();
      case "upload":
        return this.$("#import").click();
      case "addPart":
        return this.addPart().querySelector("input").focus();
      case "launchAI":
        this.request = null;
        return this.$("#assistant").showModal();
      case "closeAI":
        return this.$("#assistant").close();
      case "pickScan":
        return this.$("#scan").click();
      case "coverButton":
        return this.$("#file").click();
      case "stay":
        return this.$("#leave").close();
      case "discard":
        this.$("#leave").close();
        return this.back(true);
      case "saveExit":
        this.$("#leave").close();
        return this.$("#save").click();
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
        this.content.scrollTop = 0;
        return this.cards();
      case "reset":
        this.q = "";
        this.fav = false;
        return this.home();
      case "more": {
        if (this.mobileMenu(b)) return;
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
      case "save":
      case "heart": {
        const recipe =
          b.id === "save"
            ? this.read()
            : { ...this.r, favorite: !this.r.favorite };
        if (!recipe.title || !recipe.ingredients || !recipe.steps)
          return this.note("Заполните название, продукты и шаги");
        if (this.saving) return;
        this.saving = true;
        let key;
        try {
          key = await this.call("save", { recipe });
        } finally {
          this.saving = false;
        }
        if (!b.isConnected) return;
        if (b.id === "heart") {
          this.r.favorite = recipe.favorite;
          this.r.rev++;
          b.innerHTML =
            icon(recipe.favorite ? "heart" : "heart-outline") +
            (recipe.favorite ? " Убрать из избранного" : " В избранное");
          return;
        }
        if (recipe.id) return this.back(true);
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
    }
  }
}
if (!customElements.get("family-cookbook"))
  customElements.define("family-cookbook", Cookbook);
