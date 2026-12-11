/* DFNK B2B Portal — home mockup interactions (static demo only, no backend) */
(() => {
  const body = document.body;

  /* Mobile menu */
  const toggles = document.querySelectorAll('[data-menu-toggle]');
  toggles.forEach((btn) =>
    btn.addEventListener('click', () => {
      const header = document.querySelector('.site-header');
      if (header) document.documentElement.style.setProperty('--nav-top', header.getBoundingClientRect().bottom + 'px');
      const open = body.classList.toggle('menu-open');
      toggles.forEach((b) => b.setAttribute('aria-expanded', String(open)));
    })
  );
  document.querySelectorAll('.nav a').forEach((a) =>
    a.addEventListener('click', () => body.classList.remove('menu-open'))
  );
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') body.classList.remove('menu-open');
  });

  /* Header shadow once the page scrolls */
  const header = document.querySelector('.site-header');
  const onScroll = () => header && header.classList.toggle('is-scrolled', window.scrollY > 8);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* FAQ: keep one answer open at a time */
  const faqs = document.querySelectorAll('.faq details');
  faqs.forEach((d) =>
    d.addEventListener('toggle', () => {
      if (d.open) faqs.forEach((o) => { if (o !== d) o.open = false; });
    })
  );

  /* EN / हिं toggle: elements carry their Hindi text in data-hi */
  const setLang = (lang) => {
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-hi]').forEach((el) => {
      if (el.dataset.en === undefined) el.dataset.en = el.innerHTML;
      el.innerHTML = lang === 'hi' ? el.dataset.hi : el.dataset.en;
    });
    document.querySelectorAll('[data-lang]').forEach((b) =>
      b.setAttribute('aria-pressed', String(b.dataset.lang === lang))
    );
  };
  document.querySelectorAll('[data-lang]').forEach((b) =>
    b.addEventListener('click', () => setLang(b.dataset.lang))
  );

  /* Demo order grid: live style total + MOQ 5 check (used where [data-order-grid] exists) */
  document.querySelectorAll('[data-order-grid]').forEach((grid) => {
    const inputs = grid.querySelectorAll('input[type="number"]');
    const total = grid.querySelector('[data-total]');
    const status = grid.querySelector('[data-moq]');
    const update = () => {
      const sum = [...inputs].reduce((s, i) => s + (parseInt(i.value, 10) || 0), 0);
      if (total) total.textContent = sum;
      if (status) {
        const ok = sum >= 5;
        status.textContent = ok ? 'MOQ 5 met' : 'Add ' + (5 - sum) + ' more to reach MOQ 5';
        status.classList.toggle('is-ok', ok);
      }
    };
    inputs.forEach((i) => i.addEventListener('input', update));
    update();
  });

  /* Links to screens not built yet show a small note instead of navigating */
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.setAttribute('role', 'status');
  body.appendChild(toast);
  let timer;
  const note = (screen) => {
    toast.textContent = 'Mockup — this opens: ' + screen;
    toast.classList.add('show');
    clearTimeout(timer);
    timer = setTimeout(() => toast.classList.remove('show'), 2600);
  };
  document.addEventListener('click', (e) => {
    const el = e.target.closest('a[data-screen], button[data-screen]');
    if (!el) return;
    e.preventDefault();
    note(el.dataset.screen);
  });
  document.addEventListener('submit', (e) => {
    const form = e.target.closest('form[data-screen]');
    if (!form) return;
    e.preventDefault();
    note(form.dataset.screen);
  });
})();
