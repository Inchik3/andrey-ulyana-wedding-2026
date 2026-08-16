function getConfigValue(path) {
  return path.split(".").reduce((value, key) => value?.[key], weddingConfig);
}

function fillConfigText() {
  document.querySelectorAll("[data-config]").forEach((element) => {
    const value = getConfigValue(element.dataset.config);

    if (typeof value === "string") {
      element.textContent = value;
    }
  });
}

function renderInvitationParagraphs() {
  const container = document.querySelector('[data-render="invitationParagraphs"]');

  if (!container) {
    return;
  }

  container.replaceChildren(
    ...weddingConfig.invitation.paragraphs.map((text) => {
      const paragraph = document.createElement("p");
      paragraph.textContent = text;
      return paragraph;
    })
  );
}

function renderLocations() {
  document.querySelectorAll("[data-location]").forEach((container) => {
    const location = weddingConfig.locations[container.dataset.location];

    if (!location?.enabled) {
      container.closest(".screen")?.remove();
      return;
    }

    container.querySelector(".section-title").textContent = location.title;
    container.querySelector(".location__venue").textContent = location.venue;
    container.querySelector(".location__address").textContent = location.address;
    const arrival = container.querySelector(".location__arrival");
    const event = container.querySelector(".location__event");
    const image = container.querySelector(".location__image");

    if (arrival) {
      arrival.textContent = location.guestArrivalTime;
    }

    if (event) {
      event.textContent = location.eventTime;
    }

    if (image) {
      image.src = location.image;
      image.alt = location.venue;
    }

    container.querySelector(".location__map").href = location.mapUrl;
  });
}

function renderSchedule() {
  const list = document.getElementById("scheduleList");

  if (!list) {
    return;
  }

  const items = weddingConfig.schedule.map((item) => {
    const article = document.createElement("article");
    article.className = "program__item reveal";

    const time = document.createElement("time");
    time.className = "program__time";
    time.dateTime = item.time;
    time.textContent = item.time;

    const body = document.createElement("div");
    body.className = "program__body";

    const title = document.createElement("h3");
    title.className = "program__title";
    title.textContent = item.title;

    const description = document.createElement("p");
    description.className = "program__description";
    description.textContent = item.description;

    body.append(title, description);
    article.append(time, body);

    return article;
  });

  list.replaceChildren(...items);
}

function renderDressColors() {
  const list = document.getElementById("dressColors");

  if (!list) {
    return;
  }

  if (weddingConfig.dressCode.colors.length === 0) {
    list.remove();
    return;
  }

  const swatches = weddingConfig.dressCode.colors.map((color) => {
    const item = document.createElement("span");
    item.className = "dress__swatch";
    item.style.setProperty("--swatch", color.hex);
    item.textContent = color.name;
    return item;
  });

  list.replaceChildren(...swatches);
}

document.addEventListener("DOMContentLoaded", () => {
  fillConfigText();
  renderInvitationParagraphs();
  renderLocations();
  renderSchedule();
  renderDressColors();
  createWeddingCalendar("calendar", weddingConfig.wedding.dateISO);
  initCountdown("timer", weddingConfig.wedding.countdownTarget);
  initRsvpForm();
  initRevealAnimations();
  initMusic();
});
