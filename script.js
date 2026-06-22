const topbar = document.querySelector(".topbar");
const hero = document.querySelector("[data-spotlight]");
const eventCards = [...document.querySelectorAll(".event-card")];
const eventImage = document.querySelector("[data-event-image]");
const eventTitle = document.querySelector("[data-event-title]");
const eventKicker = document.querySelector("[data-event-kicker]");
const eventCopy = document.querySelector("[data-event-copy]");
const formatButtons = [...document.querySelectorAll("[data-format]")];
const formatCopy = document.querySelector("[data-format-copy]");

const eventContent = {
  voice: {
    image: "./assets/yandex/mks-map-14.jpg",
    kicker: "Пятница · 21:00",
    title: "Show night для компаний",
    copy:
      "Формат, который продает вечер заранее: гости видят не просто ночной клуб, а конкретный повод забронировать стол.",
  },
  show: {
    image: "./assets/yandex/mks-map-13.jpg",
    kicker: "Суббота · 22:00",
    title: "DJ & dance программа",
    copy:
      "Сайт делает шоу отдельным продуктом: свет, ведущий, танцевальные паузы и ощущение большой ночи в центре Ростова.",
  },
  birthday: {
    image: "./assets/yandex/mks-map-06.jpg",
    kicker: "Вс-Чт · по брони",
    title: "Праздник за своим столом",
    copy:
      "Для дней рождения и компаний сразу виден сценарий: стол, поздравление, микрофон и прямой звонок администратору.",
  },
};

const formatText = {
  company:
    "Для компании сайт сразу показывает главный сценарий: забронировать стол, прийти к 21:00, петь, танцевать и оставаться до поздней ночи.",
  party:
    "Для праздника важны не абстрактные преимущества, а уверенность: есть стол, программа, поздравление и понятная связь с администратором.",
  late:
    "Для позднего формата сайт работает как афиша: короткие обещания, яркий визуал, быстрый звонок и акцент на ночной энергетике.",
};

const elevateTopbar = () => {
  topbar.dataset.elevated = String(window.scrollY > 24);
};

window.addEventListener("scroll", elevateTopbar, { passive: true });
elevateTopbar();

hero?.addEventListener("pointermove", (event) => {
  const rect = hero.getBoundingClientRect();
  const x = ((event.clientX - rect.left) / rect.width) * 100;
  const y = ((event.clientY - rect.top) / rect.height) * 100;
  hero.style.setProperty("--spot-x", `${x}%`);
  hero.style.setProperty("--spot-y", `${y}%`);
});

eventCards.forEach((card) => {
  card.addEventListener("click", () => {
    const content = eventContent[card.dataset.event];
    eventCards.forEach((item) => item.classList.toggle("is-active", item === card));
    eventImage.src = content.image;
    eventKicker.textContent = content.kicker;
    eventTitle.textContent = content.title;
    eventCopy.textContent = content.copy;
  });
});

formatButtons.forEach((button) => {
  button.addEventListener("click", () => {
    formatButtons.forEach((item) => item.classList.toggle("is-active", item === button));
    formatCopy.textContent = formatText[button.dataset.format];
  });
});
