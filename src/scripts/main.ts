const deck = document.querySelector<HTMLElement>('[data-deck]');
const slides = Array.from(document.querySelectorAll<HTMLElement>('[data-slide]'));
const tabs = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-slide-tab]'));
const currentLabel = document.querySelector<HTMLElement>('[data-slide-current]');
const dock = document.querySelector<HTMLElement>('[data-dock]');
const slideIds = slides.map((slide) => slide.id);

const pad = (value: number) => String(value).padStart(2, '0');

const syncGalerias = () => {
  const galerias = Array.from(document.querySelectorAll<HTMLElement>('.capturas-mobile'));
  for (const galeria of galerias) {
    if (galeria.scrollWidth > galeria.clientWidth + 1) {
      galeria.setAttribute('tabindex', '0');
    } else {
      galeria.removeAttribute('tabindex');
    }
  }
};

interface SetActiveOptions {
  focusTab?: boolean;
  moveFocus?: boolean;
  updateHash?: boolean;
}

let activeId = '';

const setActive = (
  id: string,
  { focusTab = false, moveFocus = false, updateHash = true }: SetActiveOptions = {},
) => {
  const index = slideIds.indexOf(id);
  if (index === -1) return;
  activeId = id;

  slides.forEach((slide, slideIndex) => {
    const isActive = slide.id === id;
    slide.classList.toggle('is-active', isActive);
    slide.classList.toggle('is-before', slideIndex < index);
    slide.classList.toggle('is-after', slideIndex > index);
    slide.toggleAttribute('inert', !isActive);
    if (isActive) {
      slide.removeAttribute('aria-hidden');
      slide.scrollTop = 0;
    } else {
      slide.setAttribute('aria-hidden', 'true');
    }
  });

  for (const tab of tabs) {
    const isActive = tab.dataset.slideTab === id;
    tab.setAttribute('aria-selected', String(isActive));
    tab.tabIndex = isActive ? 0 : -1;
  }

  if (focusTab) {
    tabs.find((tab) => tab.dataset.slideTab === id)?.focus();
  }

  if (currentLabel) currentLabel.textContent = pad(index + 1);

  if (dock) {
    const progress = ((index + 1) / slideIds.length) * 100;
    dock.style.setProperty('--dock-progress', `${progress}%`);
  }

  if (updateHash && window.location.hash !== `#${id}`) {
    history.replaceState(null, '', `#${id}`);
  }

  if (moveFocus) {
    document.getElementById(id)?.focus({ preventScroll: true });
  }
};

const goTo = (index: number, options: SetActiveOptions = {}) => {
  const clamped = Math.max(0, Math.min(slideIds.length - 1, index));
  const id = slideIds[clamped];
  if (!id || id === activeId) return;
  setActive(id, options);
};

const step = (delta: number, options: SetActiveOptions = {}) => {
  const index = slideIds.indexOf(activeId);
  if (index === -1) return;
  goTo(index + delta, options);
};

for (const slide of slides) slide.tabIndex = -1;

/* ---------- Estado inicial y hash ---------- */

const initialId = window.location.hash.replace('#', '');
setActive(slideIds.includes(initialId) ? initialId : (slideIds[0] ?? ''), {
  updateHash: false,
});

window.addEventListener('hashchange', () => {
  const id = window.location.hash.replace('#', '');
  if (slideIds.includes(id) && id !== activeId) setActive(id);
});

/* ---------- Tabs del dock ---------- */

for (const tab of tabs) {
  tab.addEventListener('click', () => {
    const id = tab.dataset.slideTab;
    if (id) setActive(id);
  });
}

const tablist = document.querySelector<HTMLElement>('[role="tablist"]');
tablist?.addEventListener('keydown', (event) => {
  const current = tabs.indexOf(document.activeElement as HTMLButtonElement);
  if (current === -1) return;
  let next: number | null = null;
  switch (event.key) {
    case 'ArrowRight':
    case 'ArrowDown':
      next = (current + 1) % tabs.length;
      break;
    case 'ArrowLeft':
    case 'ArrowUp':
      next = (current - 1 + tabs.length) % tabs.length;
      break;
    case 'Home':
      next = 0;
      break;
    case 'End':
      next = tabs.length - 1;
      break;
    default:
      return;
  }
  event.preventDefault();
  event.stopPropagation();
  const id = tabs[next]?.dataset.slideTab;
  if (id) setActive(id, { focusTab: true });
});

/* ---------- Enlaces internos ---------- */

const slideLinks = Array.from(document.querySelectorAll<HTMLElement>('[data-slide-link]'));
for (const link of slideLinks) {
  link.addEventListener('click', (event) => {
    event.preventDefault();
    const id = link.dataset.slideLink;
    if (!id) return;
    if (id === activeId) {
      document.getElementById(id)?.focus({ preventScroll: true });
      return;
    }
    setActive(id, { moveFocus: true });
  });
}

/* ---------- Teclado global ---------- */

const hasOpenDialog = () => document.querySelector('dialog[open]') !== null;

document.addEventListener('keydown', (event) => {
  if (hasOpenDialog()) return;
  if (event.altKey || event.ctrlKey || event.metaKey) return;
  const target = event.target as HTMLElement | null;
  if (target?.closest('input, textarea, select, [contenteditable="true"]')) return;
  if (target?.closest('[role="tablist"]')) return;

  switch (event.key) {
    case 'ArrowRight':
    case 'ArrowDown':
    case 'PageDown':
      event.preventDefault();
      step(1, { moveFocus: true });
      break;
    case 'ArrowLeft':
    case 'ArrowUp':
    case 'PageUp':
      event.preventDefault();
      step(-1, { moveFocus: true });
      break;
    case 'Home':
      event.preventDefault();
      goTo(0, { moveFocus: true });
      break;
    case 'End':
      event.preventDefault();
      goTo(slideIds.length - 1, { moveFocus: true });
      break;
    default:
      return;
  }
});

/* ---------- Rueda del mouse: avance horizontal del main ---------- */

let wheelAccum = 0;
let wheelLockedUntil = 0;
let wheelLastEvent = 0;

deck?.addEventListener(
  'wheel',
  (event) => {
    if (hasOpenDialog() || event.ctrlKey) return;

    const horizontal = Math.abs(event.deltaX) > Math.abs(event.deltaY);
    const rawDelta = horizontal ? event.deltaX : event.deltaY;
    const unit =
      event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? (deck.clientHeight || 800) : 1;
    const delta = rawDelta * unit;

    // Si la diapositiva activa necesita scroll vertical propio (pantallas bajas),
    // dejamos que el navegador la desplace hasta llegar al borde.
    if (!horizontal) {
      const activeSlide = document.getElementById(activeId);
      if (activeSlide && activeSlide.scrollHeight > activeSlide.clientHeight + 1) {
        const atTop = activeSlide.scrollTop <= 0;
        const atBottom =
          activeSlide.scrollTop + activeSlide.clientHeight >= activeSlide.scrollHeight - 1;
        if ((delta < 0 && !atTop) || (delta > 0 && !atBottom)) return;
      }
    }

    event.preventDefault();

    const now = performance.now();
    const idle = now - wheelLastEvent;
    wheelLastEvent = now;

    if (now < wheelLockedUntil) {
      // Extendemos el bloqueo mientras llegan eventos (inercia del trackpad)
      // para no saltar varias diapositivas de una sola vez.
      wheelLockedUntil = Math.max(wheelLockedUntil, now + 120);
      wheelAccum = 0;
      return;
    }

    // Un cambio brusco de dirección reinicia la acumulación.
    if (wheelAccum !== 0 && Math.sign(delta) !== Math.sign(wheelAccum)) wheelAccum = 0;
    if (idle > 200) wheelAccum = 0;
    wheelAccum += delta;

    if (Math.abs(wheelAccum) < 30) return;

    const direction = wheelAccum > 0 ? 1 : -1;
    wheelAccum = 0;
    wheelLockedUntil = now + 600;
    step(direction, { moveFocus: true });
  },
  { passive: false },
);

/* ---------- Gesto táctil horizontal ---------- */

let touchStart: { x: number; y: number; time: number } | null = null;

deck?.addEventListener(
  'touchstart',
  (event) => {
    if (event.touches.length !== 1) {
      touchStart = null;
      return;
    }
    const touch = event.touches[0];
    touchStart = { x: touch.clientX, y: touch.clientY, time: Date.now() };
  },
  { passive: true },
);

deck?.addEventListener(
  'touchend',
  (event) => {
    if (!touchStart) return;
    const touch = event.changedTouches[0];
    const dx = touch.clientX - touchStart.x;
    const dy = touch.clientY - touchStart.y;
    const elapsed = Date.now() - touchStart.time;
    touchStart = null;
    if (elapsed > 700 || Math.abs(dx) < 60 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
    step(dx < 0 ? 1 : -1, { updateHash: true, moveFocus: true });
  },
  { passive: true },
);

/* ---------- Dialogs ---------- */

const dialogs = Array.from(document.querySelectorAll<HTMLDialogElement>('[data-dialog]'));
let dialogOpener: HTMLElement | null = null;

const focusableIn = (dialog: HTMLDialogElement) =>
  Array.from(
    dialog.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
    ),
  ).filter((element) => element.getClientRects().length > 0);

for (const dialog of dialogs) {
  dialog.addEventListener('close', () => {
    if (!hasOpenDialog()) document.documentElement.classList.remove('modal-open');
    if (dialogOpener && dialogOpener.isConnected) {
      dialogOpener.focus({ preventScroll: true });
    }
    dialogOpener = null;
  });

  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });

  dialog.addEventListener('keydown', (event) => {
    if (event.key !== 'Tab') return;
    const focusable = focusableIn(dialog);
    if (focusable.length === 0) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    const active = document.activeElement as HTMLElement | null;

    if (event.shiftKey && (active === first || active === dialog)) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && active === last) {
      event.preventDefault();
      first.focus();
    }
  });

  for (const closeButton of dialog.querySelectorAll<HTMLButtonElement>('[data-dialog-close]')) {
    closeButton.addEventListener('click', () => dialog.close());
  }
}

const openButtons = Array.from(document.querySelectorAll<HTMLElement>('[data-dialog-open]'));
for (const button of openButtons) {
  button.addEventListener('click', () => {
    const dialog = document.getElementById(
      button.dataset.dialogOpen ?? '',
    ) as HTMLDialogElement | null;
    if (!dialog || dialog.open) return;
    dialogOpener = button;
    document.documentElement.classList.add('modal-open');
    dialog.showModal();
    syncGalerias();
  });
}

/* ---------- Galerías con scroll horizontal ---------- */

syncGalerias();
window.addEventListener('resize', syncGalerias, { passive: true });
