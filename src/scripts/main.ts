const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const header = document.querySelector<HTMLElement>('[data-site-header]');

/* ---------- Navegación activa ---------- */

const navLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('[data-nav]'));
const sectionIds = navLinks
  .map((link) => link.dataset.nav)
  .filter((id, index, list): id is string => Boolean(id) && list.indexOf(id) === index);
const sections = sectionIds
  .map((id) => document.getElementById(id))
  .filter((section): section is HTMLElement => section !== null);

const setActiveNav = (id: string | null) => {
  for (const link of navLinks) {
    if (id && link.dataset.nav === id) {
      link.setAttribute('aria-current', 'location');
    } else {
      link.removeAttribute('aria-current');
    }
  }
};

const updateActiveNav = () => {
  if (sections.length === 0) return;
  const atBottom =
    window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
  if (atBottom) {
    setActiveNav(sections[sections.length - 1].id);
    return;
  }

  const marker = window.scrollY + window.innerHeight * 0.35;
  let current: string | null = null;
  for (const section of sections) {
    const top = section.getBoundingClientRect().top + window.scrollY;
    if (top <= marker) current = section.id;
  }
  setActiveNav(current);
};

/* ---------- Header y scroll ---------- */

let ticking = false;
const onScroll = () => {
  header?.classList.toggle('is-scrolled', window.scrollY > 16);
  updateActiveNav();
  ticking = false;
};

window.addEventListener(
  'scroll',
  () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(onScroll);
  },
  { passive: true },
);

onScroll();

/* ---------- Menú móvil ---------- */

const menuToggle = document.querySelector<HTMLButtonElement>('[data-menu-toggle]');
const menuPanel = document.querySelector<HTMLElement>('[data-menu-panel]');

const setMenu = (open: boolean, returnFocus = false) => {
  if (!menuToggle || !menuPanel) return;
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.textContent = open ? 'Cerrar' : 'Menú';
  menuPanel.hidden = !open;
  if (returnFocus) menuToggle.focus();
};

const isMenuOpen = () => menuToggle?.getAttribute('aria-expanded') === 'true';

menuToggle?.addEventListener('click', () => {
  setMenu(!isMenuOpen());
});

menuPanel?.addEventListener('click', (event) => {
  if ((event.target as HTMLElement).closest('a')) setMenu(false);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && isMenuOpen()) {
    setMenu(false, true);
  }
});

document.addEventListener('click', (event) => {
  if (!menuToggle || !menuPanel || !isMenuOpen()) return;
  const target = event.target as Node;
  if (!menuPanel.contains(target) && !menuToggle.contains(target)) {
    setMenu(false);
  }
});

window.matchMedia('(min-width: 901px)').addEventListener('change', (event) => {
  if (event.matches) setMenu(false);
});

/* ---------- Galerías con scroll horizontal ---------- */

const galerias = Array.from(document.querySelectorAll<HTMLElement>('.capturas-mobile'));
const syncGalerias = () => {
  for (const galeria of galerias) {
    if (galeria.scrollWidth > galeria.clientWidth + 1) {
      galeria.setAttribute('tabindex', '0');
    } else {
      galeria.removeAttribute('tabindex');
    }
  }
};
syncGalerias();
window.addEventListener('resize', syncGalerias, { passive: true });

/* ---------- Aparición de bloques ---------- */

const revealItems = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));

if (reducedMotion || !('IntersectionObserver' in window)) {
  for (const item of revealItems) item.classList.add('is-visible');
} else {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    },
    { threshold: 0.15, rootMargin: '0px 0px -8% 0px' },
  );
  for (const item of revealItems) revealObserver.observe(item);
}
