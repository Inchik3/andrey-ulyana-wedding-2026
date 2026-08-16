function initCountdown(timerId, targetISO) {
  const timer = document.getElementById(timerId);

  if (!timer) {
    return;
  }

  const targetTime = new Date(targetISO).getTime();
  const nodes = {
    days: timer.querySelector('[data-time="days"]'),
    hours: timer.querySelector('[data-time="hours"]'),
    minutes: timer.querySelector('[data-time="minutes"]'),
    seconds: timer.querySelector('[data-time="seconds"]')
  };

  const render = () => {
    const diff = Math.max(0, targetTime - Date.now());

    if (diff === 0) {
      timer.replaceChildren();
      const message = document.createElement("p");
      message.className = "timer__finished";
      message.textContent = "Сегодня наш особенный день!";
      timer.append(message);
      window.clearInterval(intervalId);
      return;
    }

    const days = Math.floor(diff / 86400000);
    const hours = Math.floor((diff % 86400000) / 3600000);
    const minutes = Math.floor((diff % 3600000) / 60000);
    const seconds = Math.floor((diff % 60000) / 1000);

    nodes.days.textContent = String(days);
    nodes.hours.textContent = String(hours).padStart(2, "0");
    nodes.minutes.textContent = String(minutes).padStart(2, "0");
    nodes.seconds.textContent = String(seconds).padStart(2, "0");
  };

  let intervalId = 0;
  render();

  if (timer.querySelector(".timer__finished")) {
    return;
  }

  intervalId = window.setInterval(render, 1000);
}
