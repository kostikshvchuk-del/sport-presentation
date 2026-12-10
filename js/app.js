(() => {
  "use strict";

  const deck = document.getElementById("deck");
  const slidePixels = document.getElementById("slidePixels");
  const slides = Array.from(deck.querySelectorAll(".slide"));
  const secretSlide = document.getElementById("slide-secret");
  const normalSlides = slides.filter((s) => s !== secretSlide);
  const totalNormal = normalSlides.length;

  const counter = document.getElementById("counter");
  const progressBar = document.getElementById("progressBar");
  const dotsWrap = document.getElementById("dots");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");

  const clueCode = Array.from(document.querySelectorAll(".frag"), (clue) => clue.textContent.trim()).join("");
  const digitsOnlyCode = clueCode.replaceAll(".", "");
  const consoleBtn = document.getElementById("consoleBtn");
  const consoleDialog = document.getElementById("consoleDialog");
  const consoleForm = document.getElementById("consoleForm");
  const consoleCommand = document.getElementById("consoleCommand");
  const consoleLog = document.getElementById("consoleLog");
  const consoleState = document.getElementById("consoleState");
  const consoleRun = document.getElementById("consoleRun");
  const consoleHelp = document.getElementById("consoleHelp");
  const closeConsoleBtn = document.getElementById("closeConsoleBtn");
  const secretTitle = document.getElementById("secretTitle");
  const signalBtn = document.getElementById("signalBtn");
  const fullscreenBtn = document.getElementById("fullscreenBtn");

  const endSignalStatus = document.getElementById("endSignalStatus");
  const endOpenBtn = document.getElementById("endOpenBtn");
  const backToPart1 = document.getElementById("backToPart1");
  const rookCard = document.getElementById("rookCard");
  const rookReplay = document.getElementById("rookReplay");
  const rookSound = document.getElementById("rookSound");

  let order = normalSlides.slice();
  let current = 0;
  let slideChanging = false;
  let touchX = 0;
  let touchY = 0;

  if (new URLSearchParams(location.search).has("flat")) {
    document.documentElement.classList.add("no-fx");
  }
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  const pixelDelays = [26, 6, 62, 34, 86, 0, 46, 72, 22, 98, 56, 14, 78, 40];
  const pixelColors = ["#14753f", "#199556", "#126539", "#1bac61"];
  slidePixels.style.setProperty("--pixel-columns", pixelDelays.length);
  pixelDelays.forEach((delay, index) => {
    const column = document.createElement("span");
    column.className = "slide-pixels__column";
    column.style.setProperty("--pixel-delay", delay + "ms");
    column.style.setProperty("--pixel-color", pixelColors[index % pixelColors.length]);
    slidePixels.appendChild(column);
  });

  async function showSlide(index, instant = false) {
    const target = Math.max(0, Math.min(index, order.length - 1));
    if (slideChanging || (!instant && target === current)) return;
    if (instant || reducedMotion.matches || document.documentElement.classList.contains("no-fx")) {
      renderSlide(target, true);
      return;
    }

    slideChanging = true;
    try {
      slidePixels.classList.add("is-covering");
      await Promise.allSettled(slidePixels.getAnimations({ subtree: true }).map((animation) => animation.finished));
      renderSlide(target);
      slidePixels.classList.replace("is-covering", "is-clearing");
      await Promise.allSettled(slidePixels.getAnimations({ subtree: true }).map((animation) => animation.finished));
    } finally {
      slidePixels.classList.remove("is-covering", "is-clearing");
      slideChanging = false;
    }
  }

  function renderSlide(index, instant = false) {
    current = index;
    const active = order[index];

    order.forEach((slide) => {
      const isActive = slide === active;
      slide.classList.toggle("is-active", isActive);
      slide.setAttribute("aria-hidden", isActive ? "false" : "true");
      if (!isActive) {
        slide.querySelectorAll(".rv.is-in").forEach((el) => {
          el.style.animationDelay = "0ms";
          el.classList.remove("is-in");
        });
      }
    });

    const revealItems = active.querySelectorAll(".rv");
    revealItems.forEach((el, i) => {
      el.style.animationDelay = instant ? "0ms" : Math.min(i * 24, 144) + "ms";
    });
    revealItems.forEach((el) => el.classList.add("is-in"));

    rookCard.classList.remove("is-replaying");
    rookSound.pause();
    active.scrollTop = 0;
    updateHud();
    renderDots();
    if (active === secretSlide) secretTitle.focus({ preventScroll: true });
  }

  function updateHud() {
    const onSecret = order[current] === secretSlide;
    counter.textContent = onSecret ? "BONUS" : String(current + 1).padStart(2, "0") + " / " + totalNormal;
    const pct = onSecret ? 100 : ((current + 1) / totalNormal) * 100;
    progressBar.style.width = pct + "%";
    prevBtn.disabled = current === 0;
    nextBtn.disabled = current === order.length - 1;
  }

  function renderDots() {
    dotsWrap.innerHTML = "";
    order.forEach((slide, i) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "dot" + (slide === secretSlide ? " dot--secret" : "");
      dot.setAttribute("role", "tab");
      dot.setAttribute("aria-selected", i === current ? "true" : "false");
      dot.setAttribute(
        "aria-label",
        slide === secretSlide ? "Bonus slide: Part II" : "Go to slide " + (i + 1)
      );
      if (i === current) dot.classList.add("is-active");
      dot.addEventListener("click", () => showSlide(i));
      dotsWrap.appendChild(dot);
    });
  }

  function nextSlide() { if (current < order.length - 1) showSlide(current + 1); }
  function prevSlide() { if (current > 0) showSlide(current - 1); }

  const commandHistory = [];
  let historyIndex = 0;
  let commandDraft = "";
  let consoleGranted = false;
  let consoleTimer;

  function openSecret() {
    showSlide(order.indexOf(secretSlide));
  }

  function writeConsole(message, type) {
    const line = document.createElement("p");
    if (type) line.className = "console__entry--" + type;
    line.textContent = message;
    consoleLog.appendChild(line);
    if (consoleLog.childElementCount > 60) consoleLog.firstElementChild.remove();
    consoleLog.scrollTop = consoleLog.scrollHeight;
  }

  function showConsoleHelp() {
    writeConsole("sudo password <code>  Submit a passcode.\nclear                 Clear the screen.\nexit                  Close the terminal.");
  }

  consoleBtn.addEventListener("click", () => {
    if (slideChanging || consoleGranted || consoleDialog.open) return;
    consoleForm.reset();
    consoleLog.replaceChildren();
    consoleCommand.removeAttribute("aria-invalid");
    commandHistory.length = 0;
    commandDraft = "";
    historyIndex = 0;
    consoleDialog.showModal();
    writeConsole("[OK] Presentation terminal ready.", "success");
    writeConsole("[LOCK] Signal 0x02 requires a passcode.");
    writeConsole("Usage: sudo password <code>  ·  Type help for commands.");
  });

  closeConsoleBtn.addEventListener("click", () => consoleDialog.close());
  consoleHelp.addEventListener("click", () => {
    showConsoleHelp();
    consoleCommand.focus();
  });
  consoleCommand.addEventListener("input", () => {
    consoleCommand.removeAttribute("aria-invalid");
  });

  consoleCommand.addEventListener("keydown", (event) => {
    if (consoleGranted || (event.key !== "ArrowUp" && event.key !== "ArrowDown")) return;
    event.preventDefault();
    if (historyIndex === commandHistory.length) commandDraft = consoleCommand.value;
    const direction = event.key === "ArrowUp" ? -1 : 1;
    historyIndex = Math.max(0, Math.min(historyIndex + direction, commandHistory.length));
    consoleCommand.value = commandHistory[historyIndex] ?? commandDraft;
    consoleCommand.setSelectionRange(consoleCommand.value.length, consoleCommand.value.length);
    consoleCommand.removeAttribute("aria-invalid");
  });

  consoleDialog.addEventListener("close", () => {
    if (!consoleGranted) return;
    clearTimeout(consoleTimer);
    consoleGranted = false;
    secretSlide.hidden = false;
    order = slides.slice();
    signalBtn.hidden = false;
    consoleBtn.hidden = true;
    endOpenBtn.hidden = false;
    endSignalStatus.textContent = "UNLOCKED";
    endSignalStatus.classList.replace("locked", "is-ok");
    openSecret();
  });

  consoleForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!consoleDialog.open || consoleGranted) return;
    const command = consoleCommand.value.trim();
    if (!command) return;
    commandHistory.push(command);
    if (commandHistory.length > 50) commandHistory.shift();
    historyIndex = commandHistory.length;
    commandDraft = "";
    consoleCommand.value = "";
    consoleCommand.removeAttribute("aria-invalid");
    consoleCommand.focus();
    writeConsole("guest@gotham:~$ " + command, "command");

    switch (command) {
      case "help": showConsoleHelp(); return;
      case "clear": consoleLog.replaceChildren(); return;
      case "exit": consoleDialog.close(); return;
    }

    const match = command.match(/^sudo\s+password\s+([0-9.]+)$/);
    if (!match || (match[1] !== clueCode && match[1] !== digitsOnlyCode)) {
      writeConsole(match
        ? "Access denied. Incorrect passcode."
        : "Unknown command. Type help or use sudo password <code>.", "error");
      consoleCommand.setAttribute("aria-invalid", "true");
      return;
    }

    consoleGranted = true;
    consoleCommand.readOnly = true;
    consoleRun.disabled = true;
    consoleHelp.disabled = true;
    consoleDialog.dataset.state = "granted";
    consoleState.textContent = "ACCESS GRANTED";
    writeConsole("[OK] Access granted. Loading Part II…", "success");
    if (reducedMotion.matches || document.documentElement.classList.contains("no-fx")) {
      consoleDialog.close();
    } else {
      consoleTimer = setTimeout(() => consoleDialog.close(), 900);
    }
  });

  signalBtn.addEventListener("click", openSecret);
  endOpenBtn.addEventListener("click", openSecret);
  backToPart1.addEventListener("click", () => showSlide(0));

  rookReplay.addEventListener("click", () => {
    rookCard.classList.remove("is-replaying");
    void rookCard.offsetWidth;
    rookCard.classList.add("is-replaying");
    rookSound.currentTime = 0;
    rookSound.play().catch((error) => {
      if (error.name !== "AbortError") console.warn("Could not play the rook sound.", error);
    });
  });

  prevBtn.addEventListener("click", prevSlide);
  nextBtn.addEventListener("click", nextSlide);

  document.addEventListener("keydown", (event) => {
    const target = event.target;
    const isControl = target instanceof Element && target.closest("button, a, input, textarea, select, [contenteditable='true']");

    if (consoleDialog.open || (target instanceof HTMLInputElement && target.type === "range")) return;

    if (event.key === "ArrowRight" || event.key === "PageDown") {
      event.preventDefault();
      nextSlide();
    } else if (event.key === "ArrowLeft" || event.key === "PageUp") {
      event.preventDefault();
      prevSlide();
    } else if (event.key === "Home") {
      event.preventDefault();
      showSlide(0);
    } else if (event.key === "End") {
      event.preventDefault();
      showSlide(order.length - 1);
    } else if (event.code === "Space") {
      if (isControl) return;
      event.preventDefault();
      nextSlide();
    } else if (event.key.toLowerCase() === "f") {
      toggleFullscreen();
    }
  });

  deck.addEventListener("touchstart", (event) => {
    const touch = event.changedTouches[0];
    touchX = touch.clientX;
    touchY = touch.clientY;
  }, { passive: true });

  deck.addEventListener("touchend", (event) => {
    if (event.target instanceof HTMLInputElement && event.target.type === "range") return;
    const touch = event.changedTouches[0];
    const dx = touch.clientX - touchX;
    const dy = touch.clientY - touchY;
    if (Math.abs(dx) > 60 && Math.abs(dy) < 55) {
      if (dx < 0) nextSlide();
      else prevSlide();
    }
  }, { passive: true });

  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      const request = document.documentElement.requestFullscreen;
      if (request) request.call(document.documentElement).catch(() => {});
    } else if (document.exitFullscreen) {
      document.exitFullscreen().catch(() => {});
    }
  }
  if (fullscreenBtn) fullscreenBtn.addEventListener("click", toggleFullscreen);

  const initialSlide = location.hash.match(/^#slide-(\d+)$/);
  showSlide(initialSlide ? Number(initialSlide[1]) - 1 : 0, true);
})();
