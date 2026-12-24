(() => {
  const links = [...document.querySelectorAll('.side-nav .nav-link')];
  const sections = links
    .map((link) => ({
      id: link.getAttribute('href').slice(1),
      link,
      el: document.querySelector(link.getAttribute('href')),
    }))
    .filter((item) => item.el);

  if (sections.length === 0) return;

  let manualTargetId = null;
  let manualTimer = null;

  function setActive(id) {
    sections.forEach(({ id: itemId, link }) => {
      const active = itemId === id;
      link.classList.toggle('active', active);
      if (active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }

  links.forEach((link) => {
    link.addEventListener('click', () => {
      const targetId = link.getAttribute('href').slice(1);
      manualTargetId = targetId;
      setActive(targetId);
      if (manualTimer) window.clearTimeout(manualTimer);
      manualTimer = window.setTimeout(() => {
        manualTargetId = null;
      }, 900);
    });
  });

  function updateOnScroll() {
    if (manualTargetId) return;

    const atBottom =
      window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 10;
    if (atBottom) {
      setActive(sections[sections.length - 1].id);
      return;
    }

    const anchor = window.innerHeight * 0.28;
    let current = sections[0];
    for (const item of sections) {
      const top = item.el.getBoundingClientRect().top;
      if (top <= anchor) {
        // Keep #projects active over #skills when both share the same row top
        if (current && item.id === 'skills' && current.id === 'projects') {
          const projTop = current.el.getBoundingClientRect().top;
          if (Math.abs(top - projTop) < 20) continue;
        }
        current = item;
      }
    }
    setActive(current.id);
  }

  window.addEventListener('scroll', updateOnScroll, { passive: true });
})();
