function createWeddingCalendar(containerId, dateISO) {
  const container = document.getElementById(containerId);

  if (!container) {
    return;
  }

  const date = new Date(dateISO);
  const year = date.getFullYear();
  const month = date.getMonth();
  const activeDay = date.getDate();
  const weekdays = ["ПН", "ВТ", "СР", "ЧТ", "ПТ", "СБ", "ВС"];
  const monthNames = [
    "января",
    "февраля",
    "марта",
    "апреля",
    "мая",
    "июня",
    "июля",
    "августа",
    "сентября",
    "октября",
    "ноября",
    "декабря"
  ];
  const firstDay = new Date(year, month, 1);
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const mondayBasedOffset = (firstDay.getDay() + 6) % 7;
  const nodes = [];

  weekdays.forEach((weekday) => {
    const element = document.createElement("span");
    element.className = "calendar__weekday";
    element.textContent = weekday;
    nodes.push(element);
  });

  for (let i = 0; i < mondayBasedOffset; i += 1) {
    const empty = document.createElement("span");
    empty.className = "calendar__day calendar__day--empty";
    empty.setAttribute("aria-hidden", "true");
    nodes.push(empty);
  }

  for (let day = 1; day <= daysInMonth; day += 1) {
    const element = document.createElement("span");
    element.className = "calendar__day";
    element.textContent = String(day);

    if (day === activeDay) {
      element.classList.add("calendar__day--active");
      element.setAttribute("aria-label", `${day} ${monthNames[month]} ${year}, дата свадьбы`);
    }

    nodes.push(element);
  }

  container.replaceChildren(...nodes);
}
