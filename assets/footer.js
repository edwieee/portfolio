(() => {
  const footer = document.querySelector('.portfolio-footer');
  if (!footer) return;

  const zone = 'Asia/Kolkata';
  const clock = footer.querySelector('[data-clock]');
  const localTime = new Intl.DateTimeFormat('en-GB', {
    timeZone: zone, hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23'
  });
  let timer;
  let inView = false;
  let opened = false;

  function tick() {
    clearTimeout(timer);
    if (!inView || document.hidden) return;
    const now = new Date();
    clock.dateTime = now.toISOString();
    clock.textContent = localTime.format(now);
    clock.hidden = false;
    timer = setTimeout(tick, 1000 - now.getMilliseconds());
  }

  function update(visible) {
    inView = visible;
    tick();
    if (!visible || opened) return;
    opened = true;
    footer.classList.add('signature-in-view');
  }
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => update(entry.isIntersecting)).observe(footer);
  } else {
    update(true);
  }
  document.addEventListener('visibilitychange', tick);
})();
