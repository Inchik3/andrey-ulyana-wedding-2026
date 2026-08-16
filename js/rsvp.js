function initRsvpForm() {
  const form = document.getElementById("rsvpForm");

  if (!form) {
    return;
  }

  const config = weddingConfig.rsvp;
  const attendanceOptions = document.getElementById("attendanceOptions");
  const drinksOptions = document.getElementById("drinksOptions");
  const drinksPanel = document.getElementById("drinksPanel");
  const submitButton = document.getElementById("rsvpSubmit");
  const status = document.getElementById("rsvpStatus");
  const errors = {
    fullName: document.getElementById("guestNameError"),
    attendance: document.getElementById("attendanceError"),
    drinks: document.getElementById("drinksError")
  };

  submitButton.textContent = config.submitButtonText;

  attendanceOptions.replaceChildren(
    ...config.attendanceOptions.map((option) => createChoice("radio", "attendance", option.value, option.label))
  );
  drinksOptions.replaceChildren(
    ...config.drinks.map((drink) => createChoice("checkbox", "drinks", drink.value, drink.label))
  );

  const updateDrinksVisibility = () => {
    const attendance = getSelectedAttendance(form);
    const declined = attendance === "declined";

    drinksPanel.classList.toggle("is-hidden", declined);
    drinksPanel.setAttribute("aria-hidden", declined ? "true" : "false");

    if (declined) {
      form.querySelectorAll('input[name="drinks"]').forEach((input) => {
        input.checked = false;
      });
      errors.drinks.textContent = "";
    }
  };

  form.addEventListener("change", (event) => {
    if (event.target.name === "attendance") {
      updateDrinksVisibility();
    }
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    clearErrors(errors, status);

    const data = collectFormData(form, config);
    const validation = validateRsvp(data);

    if (!validation.valid) {
      showErrors(errors, validation.errors);
      return;
    }

    submitButton.disabled = true;
    submitButton.textContent = "Отправляем…";

    try {
      await submitRsvp(data);
      const successText =
        data.attendance === "attending"
          ? "Спасибо! Ваш ответ отправлен. Будем рады видеть вас на нашем празднике."
          : "Спасибо, что сообщили нам.";
      status.className = "rsvp__status is-success";
      status.textContent = successText;
      form.reset();
      updateDrinksVisibility();
    } catch (error) {
      status.className = "rsvp__status is-error";
      status.textContent = "Не получилось отправить ответ. Попробуйте ещё раз.";
      console.warn("Ошибка отправки анкеты.", error);
    } finally {
      submitButton.disabled = false;
      submitButton.textContent = config.submitButtonText;
    }
  });

  updateDrinksVisibility();
}

function createChoice(type, name, value, labelText) {
  const label = document.createElement("label");
  const input = document.createElement("input");
  const text = document.createElement("span");

  input.type = type;
  input.name = name;
  input.value = value;
  text.textContent = labelText;
  label.append(input, text);

  return label;
}

function getSelectedAttendance(form) {
  return form.querySelector('input[name="attendance"]:checked')?.value || "";
}

function collectFormData(form, config) {
  const attendance = getSelectedAttendance(form);
  const drinkLabels = new Map(config.drinks.map((drink) => [drink.value, drink.label]));
  const drinks = [...form.querySelectorAll('input[name="drinks"]:checked')].map((input) => drinkLabels.get(input.value));

  return {
    fullName: form.fullName.value.trim(),
    attendance,
    attendanceLabel: config.attendanceOptions.find((option) => option.value === attendance)?.label || "",
    drinks: attendance === "attending" ? drinks : [],
    comment: form.comment.value.trim(),
    userAgent: navigator.userAgent
  };
}

function validateRsvp(data) {
  const errors = {};

  if (!data.fullName) {
    errors.fullName = "Пожалуйста, укажите имя и фамилию.";
  }

  if (!data.attendance) {
    errors.attendance = "Пожалуйста, выберите вариант ответа.";
  }

  if (data.attendance === "attending" && data.drinks.length === 0) {
    errors.drinks = "Пожалуйста, выберите минимум один напиток.";
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors
  };
}

function showErrors(errorNodes, errors) {
  Object.entries(errors).forEach(([key, message]) => {
    if (errorNodes[key]) {
      errorNodes[key].textContent = message;
    }
  });
}

function clearErrors(errorNodes, status) {
  Object.values(errorNodes).forEach((node) => {
    node.textContent = "";
  });
  status.className = "rsvp__status";
  status.textContent = "";
}

async function submitRsvp(formData) {
  const url = weddingConfig.rsvp.googleAppsScriptUrl;
  const payload = {
    ...formData,
    attendanceValue: formData.attendance,
    attendance: formData.attendanceLabel,
    drinksText: formData.drinks.join(", "),
    submittedAt: new Date().toISOString()
  };

  if (!url) {
    localStorage.setItem("weddingRsvpLastResponse", JSON.stringify(payload));
    console.log("RSVP сохранён локально:", payload);
    await new Promise((resolve) => window.setTimeout(resolve, 500));
    return;
  }

  await fetch(url, {
    method: "POST",
    mode: "no-cors",
    headers: {
      "Content-Type": "text/plain;charset=utf-8"
    },
    body: JSON.stringify(payload)
  });
}
