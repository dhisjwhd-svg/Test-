(() => {
  const home = document.getElementById('home');
  const items = [...document.querySelectorAll('.menu-item')];
  const screens = [...document.querySelectorAll('.screen')];
  const flash = document.querySelector('.transition-flash');
  let selected = 0;
  let busy = false;

  function updateSelection(index) {
    selected = Math.max(0, Math.min(items.length - 1, index));
    items.forEach((item, i) => {
      item.classList.toggle('is-selected', i === selected);
      item.setAttribute('aria-current', i === selected ? 'true' : 'false');
    });
    const bars = document.querySelectorAll('.menu-indicator span');
    bars.forEach((bar, i) => bar.style.background = i === selected ? 'var(--cyan)' : '#394653');
  }

  function navigate(id) {
    if (busy) return;
    const target = document.getElementById(id);
    if (!target || target === home) return;
    busy = true;
    flash.classList.remove('is-flashing');
    void flash.offsetWidth;
    flash.classList.add('is-flashing');
    window.setTimeout(() => {
      screens.forEach(screen => {
        const active = screen === target;
        screen.hidden = !active;
        screen.classList.toggle('is-active', active);
      });
      window.scrollTo({top: 0, behavior: 'instant'});
      busy = false;
    }, 130);
  }

  function goHome() {
    if (busy) return;
    busy = true;
    flash.classList.remove('is-flashing');
    void flash.offsetWidth;
    flash.classList.add('is-flashing');
    window.setTimeout(() => {
      screens.forEach(screen => {
        const active = screen === home;
        screen.hidden = !active;
        screen.classList.toggle('is-active', active);
      });
      busy = false;
    }, 130);
  }

  items.forEach((item, index) => {
    item.addEventListener('mouseenter', () => updateSelection(index));
    item.addEventListener('focus', () => updateSelection(index));
    item.addEventListener('click', () => navigate(item.dataset.page));
  });
  document.querySelectorAll('[data-home]').forEach(button => button.addEventListener('click', goHome));

  document.addEventListener('keydown', event => {
    if (!home.classList.contains('is-active') || home.hidden) return;
    if (event.key === 'ArrowDown') { event.preventDefault(); updateSelection(selected + 1); }
    if (event.key === 'ArrowUp') { event.preventDefault(); updateSelection(selected - 1); }
    if (event.key === 'Enter' || event.key === ' ') {
      if (document.activeElement?.classList.contains('menu-item')) return;
      event.preventDefault();
      navigate(items[selected].dataset.page);
    }
  });

  const clock = document.getElementById('clock');
  const tick = () => { clock.textContent = new Intl.DateTimeFormat(undefined, {hour:'2-digit', minute:'2-digit', second:'2-digit', hour12:false}).format(new Date()); };
  tick();
  window.setInterval(tick, 1000);
  updateSelection(0);
})();