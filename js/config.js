const weddingConfig = {
  couple: {
    groomName: "Андрей",
    brideName: "Ульяна",
    combinedName: "Андрей & Ульяна"
  },

  wedding: {
    dateISO: "2026-10-31T15:30:00+03:00",
    dateText: "31 октября 2026",
    dateNumeric: "31.10.2026",
    countdownTarget: "2026-10-31T15:30:00+03:00",
    rsvpDeadline: "31 октября 2026"
  },

  invitation: {
    eyebrow: "приглашение на свадьбу",
    greeting: "Родные и близкие!",
    title: "Мы женимся!",
    paragraphs: [
      "С большим трепетом приглашаем вас разделить с нами один из самых важных дней нашей жизни.",
      "Будем счастливы видеть вас рядом в этот особенный день."
    ]
  },

  locations: {
    ceremony: {
      enabled: true,
      title: "Приазовье",
      venue: "Гостиничный комплекс «Приазовье»",
      address: "Таганрог, улица Бабушкина, 2Д",
      guestArrivalTime: "15:30",
      eventTime: "16:00",
      mapUrl: "https://yandex.ru/maps/?text=%D0%A2%D0%B0%D0%B3%D0%B0%D0%BD%D1%80%D0%BE%D0%B3%2C%20%D1%83%D0%BB%D0%B8%D1%86%D0%B0%20%D0%91%D0%B0%D0%B1%D1%83%D1%88%D0%BA%D0%B8%D0%BD%D0%B0%2C%202%D0%94",
      image: "assets/images/venue.webp"
    }
  },

  schedule: [
    {
      time: "15:30",
      title: "Сбор гостей",
      description: "Начало сбора гостей"
    },
    {
      time: "16:00",
      title: "Выездная церемония",
      description: "Торжественный момент"
    },
    {
      time: "17:00",
      title: "Праздничный ужин",
      description: "Начало праздничной части"
    }
  ],

  dressCode: {
    title: "Dress Code",
    name: "В ЧЕМ ДУШЕ УГОДНО",
    russianName: "Свободный стиль",
    text: "Приходите в том, в чем душе угодно. Главное - ваше хорошее настроение.",
    colors: []
  },

  music: {
    enabled: true,
    src: "assets/audio/wedding-music.mp3",
    volume: 0.35,
    loop: true,
    rememberPreference: true,
    storageKey: "weddingMusicPreference"
  },

  rsvp: {
    title: "Анкета гостя",
    deadlineText: "Пожалуйста, подтвердите присутствие до 31 октября 2026.",

    attendanceOptions: [
      {
        value: "attending",
        label: "Да, буду присутствовать"
      },
      {
        value: "declined",
        label: "К сожалению, не смогу присутствовать"
      }
    ],

    drinksQuestion: "Что предпочитаете из напитков?",

    drinks: [
      {
        value: "cognac",
        label: "Коньяк"
      },
      {
        value: "whiskey",
        label: "Виски"
      },
      {
        value: "white-wine",
        label: "Вино белое"
      },
      {
        value: "red-wine",
        label: "Вино красное"
      },
      {
        value: "champagne",
        label: "Шампанское"
      }
    ],

    submitButtonText: "Отправить",
    googleAppsScriptUrl: "https://script.google.com/macros/s/AKfycbwY2mAxnmjztgtR8r2yspZTOU2kkdNUDk1Qfld-MbXXuGRqtx_nv6UJPg8-tdP9WLyr/exec"
  }
};

window.weddingConfig = weddingConfig;
