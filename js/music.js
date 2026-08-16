function initMusic() {
  const config = weddingConfig.music;
  const audio = document.getElementById("backgroundMusic");
  const button = document.getElementById("musicButton");

  if (!config.enabled || !audio || !button) {
    return;
  }

  let isPlaying = false;
  let isTryingToPlay = false;
  const savedPreference = config.rememberPreference ? localStorage.getItem(config.storageKey) : "";
  let userDisabled = savedPreference === "disabled";
  let fadeId = 0;

  audio.volume = 0;
  audio.loop = config.loop;

  const getVolumeOnIcon = () => `
    <svg class="music-toggle__icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M4 9v6h4l5 4V5L8 9H4Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <path class="music-toggle__wave music-toggle__wave--inner" d="M16 9.5c.8.7 1.2 1.5 1.2 2.5s-.4 1.8-1.2 2.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <path class="music-toggle__wave music-toggle__wave--outer" d="M18.5 7c1.4 1.4 2.2 3.1 2.2 5s-.8 3.6-2.2 5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
    </svg>
  `;

  const getVolumeOffIcon = () => `
    <svg class="music-toggle__icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M4 9v6h4l5 4V5L8 9H4Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <path d="M18 9l3 3m0-3-3 3" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
    </svg>
  `;

  const setButtonState = (playing) => {
    isPlaying = playing;
    button.classList.toggle("is-playing", playing);
    button.setAttribute("aria-pressed", String(playing));
    button.setAttribute("aria-label", playing ? "Выключить музыку" : "Включить музыку");
    button.innerHTML = playing ? getVolumeOnIcon() : getVolumeOffIcon();
  };

  const disableButton = () => {
    button.setAttribute("aria-disabled", "true");
    button.disabled = true;
    setButtonState(false);
  };

  const fadeVolume = (from, to, duration, onDone) => {
    fadeId += 1;
    const currentFade = fadeId;
    const start = performance.now();

    const step = (now) => {
      if (currentFade !== fadeId) {
        return;
      }

      const progress = Math.min((now - start) / duration, 1);
      audio.volume = from + (to - from) * progress;

      if (progress < 1) {
        requestAnimationFrame(step);
      } else if (onDone) {
        onDone();
      }
    };

    audio.volume = from;
    requestAnimationFrame(step);
  };

  const playMusic = async (savePreference) => {
    if (button.disabled || userDisabled || isTryingToPlay) {
      return false;
    }

    try {
      isTryingToPlay = true;
      audio.volume = 0;
      await audio.play();
      setButtonState(true);
      fadeVolume(0, config.volume, 420);

      if (savePreference && config.rememberPreference) {
        localStorage.setItem(config.storageKey, "enabled");
      }

      return true;
    } catch (error) {
      setButtonState(false);
      console.warn("Автоматическое воспроизведение заблокировано браузером.");
      return false;
    } finally {
      isTryingToPlay = false;
    }
  };

  const pauseMusic = () => {
    userDisabled = true;
    isTryingToPlay = false;

    if (config.rememberPreference) {
      localStorage.setItem(config.storageKey, "disabled");
    }

    fadeVolume(audio.volume, 0, 340, () => {
      audio.pause();
      audio.volume = config.volume;
      setButtonState(false);
    });
  };

  audio.addEventListener("error", () => {
    console.warn("Музыкальный файл не загрузился. Сайт продолжает работу без музыки.");
    disableButton();
  });

  button.addEventListener("click", async () => {
    if (button.disabled) {
      return;
    }

    if (isPlaying) {
      pauseMusic();
      return;
    }

    userDisabled = false;
    await playMusic(true);
  });

  const removeUnlockListeners = () => {
    unlockEvents.forEach((eventName) => {
      document.removeEventListener(eventName, retryOnInteraction);
    });
  };

  const retryOnInteraction = async (event) => {
    if (event.target.closest?.("#musicButton")) {
      return;
    }

    if (userDisabled || isPlaying) {
      removeUnlockListeners();
      return;
    }

    const started = await playMusic(false);

    if (started) {
      removeUnlockListeners();
    }
  };

  const unlockEvents = ["pointerdown", "touchstart", "click", "keydown", "scroll"];

  unlockEvents.forEach((eventName) => {
    document.addEventListener(eventName, retryOnInteraction, { passive: true });
  });

  if (savedPreference === "enabled" || !userDisabled) {
    playMusic(false);
  } else {
    setButtonState(false);
    audio.volume = config.volume;
  }

  if (!isPlaying) {
    setButtonState(false);
  }
}
