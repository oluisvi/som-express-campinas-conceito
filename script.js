(() => {
  const nav = document.querySelector('.topbar nav');
  const menu = document.querySelector('.menu');
  const form = document.querySelector('#event-form');

  menu?.addEventListener('click', () => {
    const open = menu.getAttribute('aria-expanded') !== 'true';
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? 'Fechar navegação' : 'Abrir navegação');
    nav?.classList.toggle('open', open);
  });

  nav?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
    nav.classList.remove('open');
    menu?.setAttribute('aria-expanded', 'false');
    menu?.setAttribute('aria-label', 'Abrir navegação');
  }));

  document.querySelectorAll('.context-card').forEach((card) => card.addEventListener('click', () => {
    const kind = form?.elements.namedItem('kind');
    if (kind) kind.value = card.dataset.kind || '';
    document.querySelector('#brief')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.setTimeout(() => kind?.focus(), 350);
  }));

  form?.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const lines = [
      'Olá! Encontrei a Som Express e gostaria de conversar sobre a locação para um evento.',
      data.get('kind') && `Tipo de evento: ${data.get('kind')}`,
      data.get('when') && `Data e horário: ${data.get('when')}`,
      data.get('place') && `Local: ${data.get('place')}`,
      data.get('people') && `Público aproximado: ${data.get('people')}`,
      data.get('purpose') && `O que preciso sonorizar: ${data.get('purpose')}`,
      data.get('inside') && 'Ambiente: fechado',
      '',
      'Podemos conversar sobre o que faz sentido para essa ocasião?'
    ].filter((line) => line !== false && line !== null && line !== undefined && line !== '');
    const url = `https://wa.me/5519993815900?text=${encodeURIComponent(lines.join('\n'))}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  });
})();
