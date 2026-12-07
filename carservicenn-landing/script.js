// ==========================================================================
// CarServiceNN — вариант 2: данные услуг, модальные окна, форма записи
// ==========================================================================

const PHONE_LINK = "tel:+78312833868";

const icons = {
  gauge: `<svg viewBox="0 0 48 48" fill="none" stroke-width="1.3" stroke-linecap="round">
    <circle cx="24" cy="24" r="15"/><circle cx="24" cy="24" r="2.5"/>
    <path d="M24 24l9-7"/><path d="M10 33h4M34 33h4"/>
  </svg>`,
  wheel: `<svg viewBox="0 0 48 48" fill="none" stroke-width="1.3" stroke-linecap="round">
    <circle cx="24" cy="24" r="15"/><circle cx="24" cy="24" r="4"/>
    <path d="M24 20V9M20.5 26L11 31M27.5 26l9.5 5"/>
  </svg>`,
  spring: `<svg viewBox="0 0 48 48" fill="none" stroke-width="1.3" stroke-linecap="round">
    <path d="M14 9h20M14 39h20"/>
    <path d="M18 12c10 0 10 5 0 5s-10 5 0 5 10 5 0 5 10 5 0 5"/>
    <path d="M15 12h18M15 36h18"/>
  </svg>`,
  engine: `<svg viewBox="0 0 48 48" fill="none" stroke-width="1.3" stroke-linecap="round">
    <path d="M9 20h4v-4h9v4h6v6h11v10H16v-6H9z"/>
    <path d="M22 16v-4h8v4"/>
  </svg>`
};

const tiles = [
  {
    title: "Диагностика",
    desc: "Оборудование Autel, поиск причины неисправности, а не замена деталей наугад.",
    type: "DIAGNOSTICS",
    icon: "gauge",
    img: "img/usluga-diagnostika.jpg",
    alt: "Автомобиль на подъёмнике в цеху CarServiceNN перед диагностикой",
    full: "Проверяем электронные системы автомобиля на оборудовании Autel, осматриваем узлы на подъёмнике и объясняем, что нужно делать и почему.",
    items: ["Компьютерная диагностика", "Осмотр на подъёмнике", "Поиск причины неисправности", "Согласование работ и стоимости"]
  },
  {
    title: "Развал-схождение 3D",
    desc: "Новый 3D-стенд: обе оси за один визит и ровный руль на выходе.",
    type: "ALIGNMENT",
    icon: "wheel",
    img: "img/usluga-razval.jpg",
    alt: "Мишень 3D-стенда, закреплённая на колесе автомобиля",
    full: "Регулируем углы установки колёс на 3D-стенде, проверяем результат на тестовой поездке и добиваемся ровного положения руля — включая китайские автомобили.",
    items: ["3D-диагностика геометрии", "Регулировка двух осей", "Проверка на тест-драйве", "Ровный руль"]
  },
  {
    title: "Подвеска и ходовая",
    desc: "Шаровые, сайлентблоки, амортизаторы, ступицы — на трёх подъёмниках.",
    type: "SUSPENSION",
    icon: "spring",
    img: "img/usluga-podveska.jpg",
    alt: "Кроссовер поднят на подъёмнике, мастер осматривает подвеску снизу",
    full: "Диагностика и ремонт подвески: рычаги, шаровые опоры, сайлентблоки, амортизаторы, ступичные подшипники и стойки стабилизатора.",
    items: ["Диагностика ходовой", "Амортизаторы и пружины", "Шаровые и сайлентблоки", "Ступичные подшипники"]
  },
  {
    title: "Ремонт двигателя",
    desc: "Диагностика, замена цепи ГРМ, капитальный ремонт и обкатка.",
    type: "ENGINE",
    icon: "engine",
    img: "img/usluga-dvigatel.jpg",
    alt: "Автомобиль с открытым капотом на подъёмнике перед ремонтом двигателя",
    full: "Диагностика и ремонт двигателя любой сложности: замена цепи и ремня ГРМ, прокладки ГБЦ, сальников и опор, капитальный ремонт.",
    items: ["Диагностика двигателя", "Замена цепи и ремня ГРМ", "Капитальный ремонт", "Прокладки и сальники"]
  }
];

const rows = [
  { title: "Тормозная система", desc: "Колодки, диски, суппорты, проточка дисков без снятия.", full: "Замена колодок и дисков, ремонт суппортов, замена тормозной жидкости и проточка дисков на стенде без снятия.", items: ["Колодки и диски", "Ремонт суппортов", "Проточка без снятия", "Прокачка тормозов"] },
  { title: "Коробки передач", desc: "Масло в АКПП и МКПП, ремонт МКПП, сцепление.", full: "Замена масла в АКПП, МКПП, редукторах и раздатках, ремонт МКПП и замена сцепления.", items: ["Масло в АКПП", "Масло в МКПП и редукторах", "Ремонт МКПП", "Сцепление"] },
  { title: "Электрооборудование", desc: "Генератор, стартер, печка, проводка, системы комфорта.", full: "Диагностика и ремонт электрооборудования: генератор, стартер, отопитель, проводка и системы комфорта.", items: ["Диагностика Autel", "Генератор и стартер", "Ремонт печки", "Проводка"] },
  { title: "Кондиционер", desc: "Заправка на автоматической станции, чистка, поиск утечек.", full: "Диагностика системы кондиционирования, поиск утечек, заправка на автоматической станции, антибактериальная чистка и ремонт компонентов.", items: ["Диагностика", "Заправка автоматической станцией", "Антибактериальная чистка", "Ремонт компрессора"] },
  { title: "Чистка форсунок", desc: "Ультразвуковая очистка на стенде, проверка распыла.", full: "Проверка и ультразвуковая очистка топливных форсунок: восстановление распыла и равномерной подачи топлива.", items: ["Проверка распыла", "Ультразвуковая чистка", "Проверка производительности"] },
  { title: "Рулевое управление", desc: "Рейки, тяги, наконечники, жидкость ГУР.", full: "Замена рулевых тяг и наконечников, ремонт рулевой рейки, замена жидкости ГУР, устранение стуков и люфта.", items: ["Тяги и наконечники", "Рулевая рейка", "Жидкость ГУР", "Устранение люфта"] },
  { title: "Шиномонтаж", desc: "Сезонная смена колёс, балансировка, ремонт проколов.", full: "Сезонный шиномонтаж: снятие и установка колёс, монтаж и демонтаж шин, балансировка, ремонт проколов.", items: ["Снятие и установка", "Балансировка", "Ремонт проколов"] },
  { title: "Выхлоп и сварка", desc: "Глушители, катализаторы, сварочные работы по выхлопу.", full: "Ремонт выхлопной системы: замена и ремонт глушителей, замена катализаторов, сварочные работы.", items: ["Ремонт глушителей", "Замена катализаторов", "Сварочные работы"] }
];

const allServices = [...tiles, ...rows];

// ---------- Отрисовка ----------
const tilesBox = document.querySelector("#tiles");
if (tilesBox) {
  tilesBox.innerHTML = tiles
    .map((s, i) => `
      <article class="tile">
        <div class="tile-art${s.img ? " tile-art--photo" : ""}">
          ${s.img
            ? `<img src="${s.img}" alt="${s.alt || s.title}" width="960" height="720" loading="lazy">`
            : (icons[s.icon] || "")}
          <div class="tile-cap"><span>0${i + 1}</span><span>${s.type}</span></div>
        </div>
        <h3 class="tile-title">${s.title}</h3>
        <p class="tile-desc">${s.desc}</p>
        <div class="split">
          <button type="button" class="btn btn-dark open-form" data-service="${s.title}">Записаться</button>
          <a class="btn-arrow" href="${PHONE_LINK}" aria-label="Позвонить в автосервис">
            <svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true">
              <path d="M3.2 2.6h2.1l1 2.5-1.4 1a8 8 0 0 0 3.9 3.9l1-1.4 2.5 1v2.1c0 .6-.5 1-1 1A11.2 11.2 0 0 1 2.2 3.6c0-.6.4-1 1-1z"/>
            </svg>
          </a>
        </div>
      </article>`)
    .join("");
}

const rowsBox = document.querySelector("#rows");
if (rowsBox) {
  rowsBox.innerHTML = rows
    .map((s, i) => `
      <div class="row">
        <div class="row-icon" aria-hidden="true">${String(i + 1).padStart(2, "0")}</div>
        <div class="row-text">
          <b>${s.title}</b>
          <span>${s.desc}</span>
        </div>
        <button type="button" class="btn-ghost" data-service="${s.title}">Подробнее</button>
      </div>`)
    .join("");
}

// ---------- Модальные окна ----------
const serviceModal = document.querySelector("#serviceModal");
const serviceContent = document.querySelector("#serviceContent");
const formModal = document.querySelector("#formModal");
const form = document.querySelector("#leadForm");
const select = document.querySelector("#serviceSelect");
const formError = document.querySelector("#formError");
const formSuccess = document.querySelector("#formSuccess");

let lastFocused = null;

if (select) {
  select.innerHTML = allServices.map((s) => `<option value="${s.title}">${s.title}</option>`).join("");
}

function lockBody() {
  document.body.style.overflow = document.querySelector(".modal.open") ? "hidden" : "";
}

function openModal(modal) {
  if (!modal) return;
  lastFocused = document.activeElement;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  lockBody();
  const closeBtn = modal.querySelector(".modal-close");
  if (closeBtn) closeBtn.focus();
}

function closeModal(modal) {
  if (!modal || !modal.classList.contains("open")) return;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  if (modal === formModal) resetForm();
  lockBody();
  if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
}

function resetForm() {
  if (form) form.reset();
  if (formSuccess) formSuccess.classList.remove("show");
  if (formError) formError.classList.remove("show");
  document.querySelectorAll("#leadForm .invalid").forEach((el) => el.classList.remove("invalid"));
}

function openForm(service) {
  if (!formModal) return;
  resetForm();
  if (select) {
    if (service && Array.from(select.options).some((o) => o.value === service)) {
      select.value = service;
    } else {
      select.selectedIndex = 0;
    }
  }
  openModal(formModal);
}

function openServiceModal(title) {
  const s = allServices.find((x) => x.title === title);
  if (!s || !serviceModal || !serviceContent) return;

  serviceContent.innerHTML = `
    <h2 id="serviceTitle">${s.title}</h2>
    <p class="modal-lead">${s.full}</p>
    <div class="modal-list">${s.items.map((x) => `<div>${x}</div>`).join("")}</div>
    <button type="button" class="btn btn-dark open-form" data-service="${s.title}">Записаться</button>`;

  serviceModal.setAttribute("aria-labelledby", "serviceTitle");
  openModal(serviceModal);
}

// клики по кнопкам записи и «Подробнее»
document.addEventListener("click", (e) => {
  const formBtn = e.target.closest(".open-form");
  if (formBtn) {
    e.preventDefault();
    if (serviceModal && serviceModal.classList.contains("open")) closeModal(serviceModal);
    openForm(formBtn.dataset.service);
    return;
  }

  const moreBtn = e.target.closest(".row .btn-ghost");
  if (moreBtn) {
    e.preventDefault();
    openServiceModal(moreBtn.dataset.service);
  }
});

document.querySelectorAll(".modal-close, .modal-backdrop").forEach((el) => {
  el.addEventListener("click", () => closeModal(el.closest(".modal")));
});

// ---------- Удержание фокуса в модалке ----------
document.addEventListener("keydown", (e) => {
  if (e.key !== "Tab") return;
  const modal = document.querySelector(".modal.open");
  if (!modal) return;
  const items = modal.querySelectorAll(
    'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])'
  );
  if (!items.length) return;
  const first = items[0];
  const last = items[items.length - 1];
  if (e.shiftKey && document.activeElement === first) {
    e.preventDefault();
    last.focus();
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault();
    first.focus();
  }
});

// ---------- Escape ----------
document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  if (formModal && formModal.classList.contains("open")) return closeModal(formModal);
  if (serviceModal && serviceModal.classList.contains("open")) return closeModal(serviceModal);
  if (drawer && drawer.classList.contains("open")) toggleDrawer(false);
});

// ---------- Меню на телефоне ----------
const burger = document.querySelector(".burger");
const drawer = document.querySelector("#drawer");

function toggleDrawer(open) {
  if (!drawer || !burger) return;
  drawer.classList.toggle("open", open);
  burger.setAttribute("aria-expanded", String(open));
  burger.setAttribute("aria-label", open ? "Закрыть меню" : "Открыть меню");
}

if (burger && drawer) {
  burger.addEventListener("click", () => toggleDrawer(!drawer.classList.contains("open")));
  drawer.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => toggleDrawer(false)));
}

// ---------- Маска телефона ----------
const phoneInput = form ? form.querySelector('input[name="phone"]') : null;

function formatPhone(value) {
  let digits = value.replace(/\D/g, "");
  if (digits.startsWith("8")) digits = "7" + digits.slice(1);
  if (!digits.startsWith("7")) digits = "7" + digits;
  digits = digits.slice(0, 11);

  let out = "+7";
  if (digits.length > 1) out += " (" + digits.slice(1, 4);
  if (digits.length >= 5) out += ") " + digits.slice(4, 7);
  if (digits.length >= 8) out += "-" + digits.slice(7, 9);
  if (digits.length >= 10) out += "-" + digits.slice(9, 11);
  return out;
}

if (phoneInput) {
  phoneInput.addEventListener("input", () => { phoneInput.value = formatPhone(phoneInput.value); });
  phoneInput.addEventListener("focus", () => { if (!phoneInput.value) phoneInput.value = "+7 ("; });
  phoneInput.addEventListener("blur", () => {
    if (phoneInput.value.replace(/\D/g, "").length <= 1) phoneInput.value = "";
  });
}

// ---------- Проверка и отправка формы ----------
function markInvalid(el, invalid) {
  const field = el.closest(".field") || el.closest(".check");
  if (field) field.classList.toggle("invalid", invalid);
}

if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (formError) formError.classList.remove("show");

    const name = form.querySelector('input[name="name"]');
    const phone = form.querySelector('input[name="phone"]');
    const agree = form.querySelector('input[name="agree"]');

    const nameOk = name.value.trim().length >= 2;
    const digits = phone.value.replace(/\D/g, "");
    const phoneOk = digits.length === 11 && digits.startsWith("7");
    const agreeOk = agree.checked;

    markInvalid(name, !nameOk);
    markInvalid(phone, !phoneOk);
    markInvalid(agree, !agreeOk);

    const fail = (msg, el) => {
      if (formError) {
        formError.textContent = msg;
        formError.classList.add("show");
      }
      el.focus();
    };

    if (!nameOk) return fail("Укажите имя — так удобнее к вам обращаться.", name);
    if (!phoneOk) return fail("Введите телефон в формате +7 (___) ___-__-__.", phone);
    if (!agreeOk) return fail("Отметьте согласие на обработку персональных данных.", agree);

    const submitBtn = form.querySelector('button[type="submit"]');
    if (submitBtn) submitBtn.disabled = true;
    if (formSuccess) formSuccess.classList.add("show");

    // Демонстрационная отправка: для продакшена подключите HTTPS-эндпоинт.
    setTimeout(() => {
      if (formSuccess) formSuccess.classList.remove("show");
      form.reset();
      document.querySelectorAll("#leadForm .invalid").forEach((el) => el.classList.remove("invalid"));
      if (submitBtn) submitBtn.disabled = false;
      closeModal(formModal);
    }, 2000);
  });

  form.addEventListener("input", (e) => {
    if (e.target.matches("input, select, textarea")) {
      markInvalid(e.target, false);
      if (formError) formError.classList.remove("show");
    }
  });
}

// ---------- Плавная прокрутка ----------
document.querySelectorAll('a[href^="#"]').forEach((a) => {
  a.addEventListener("click", (e) => {
    const href = a.getAttribute("href");
    if (!href || href === "#") return;
    const target = document.querySelector(href);
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
    history.replaceState(null, "", href);
  });
});
