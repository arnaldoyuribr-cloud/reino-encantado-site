/* Reino Encantado Montessori — scripts do site */
(() => {
  const WHATS = '5565999754546';
  const root = document.documentElement;

  /* ---------- Abertura animada ---------- */
  const intro = document.getElementById('intro');
  const fecharIntro = () => {
    if (!intro || intro.dataset.fechado) return;
    intro.dataset.fechado = '1';
    intro.classList.add('saindo');
    setTimeout(() => { root.classList.remove('intro'); intro.remove(); }, 650);
  };
  if (intro && root.classList.contains('intro')) {
    setTimeout(fecharIntro, root.classList.contains('intro-calma') ? 1500 : 4500);
    intro.addEventListener('click', fecharIntro);
    addEventListener('keydown', fecharIntro, { once: true });
  } else if (intro) {
    intro.remove();
  }

  /* ---------- Ano no rodapé ---------- */
  const ano = document.getElementById('ano');
  if (ano) ano.textContent = new Date().getFullYear();

  /* ---------- Cabeçalho sólido ao rolar ---------- */
  const topo = document.getElementById('topo');
  let pendente = false;
  const atualizaTopo = () => { topo.classList.toggle('solido', scrollY > 40); pendente = false; };
  atualizaTopo();
  addEventListener('scroll', () => {
    if (!pendente) { pendente = true; requestAnimationFrame(atualizaTopo); }
  }, { passive: true });

  /* ---------- Menu mobile ---------- */
  const hamb = document.querySelector('.hamb');
  const menu = document.getElementById('menu');
  const setMenu = (aberto) => {
    menu.classList.toggle('aberto', aberto);
    hamb.classList.toggle('aberto', aberto);
    hamb.setAttribute('aria-expanded', String(aberto));
    hamb.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');
  };
  hamb.addEventListener('click', () => setMenu(!menu.classList.contains('aberto')));
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
  addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

  /* ---------- Animações ao rolar ---------- */
  const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('.stagger').forEach(g => {
    [...g.children].forEach((c, i) => c.style.setProperty('--i', i));
  });
  const alvos = document.querySelectorAll('.revelar, .stagger');
  if ('IntersectionObserver' in window && !calmo) {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visivel'); io.unobserve(e.target); }
    }), { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });
    alvos.forEach(el => io.observe(el));
  } else {
    alvos.forEach(el => el.classList.add('visivel'));
  }

  /* Entrada do topo: depois da abertura, ou na hora se não houver abertura */
  const mostraTopo = () => root.classList.add('pronto');
  if (intro && root.classList.contains('intro')) {
    new MutationObserver((m, obs) => {
      if (intro.classList.contains('saindo')) { setTimeout(mostraTopo, 150); obs.disconnect(); }
    }).observe(intro, { attributes: true, attributeFilter: ['class'] });
    setTimeout(mostraTopo, 6000);
  } else {
    requestAnimationFrame(mostraTopo);
  }

  /* Parallax suave e selo girando com a rolagem (só transform, leve no celular) */
  const plx = [...document.querySelectorAll('[data-parallax]')];
  const selo = document.querySelector('.selo .gira');
  if (!calmo && (plx.length || selo)) {
    let agendado = false;
    const move = () => {
      agendado = false;
      const vh = innerHeight;
      plx.forEach(el => {
        const r = el.getBoundingClientRect();
        if (r.bottom < -100 || r.top > vh + 100) return;
        const centro = r.top + r.height / 2 - vh / 2;
        let y = -centro * parseFloat(el.dataset.parallax);
        if (el.dataset.parallaxMax) {
          const lim = el.offsetHeight * parseFloat(el.dataset.parallaxMax);
          y = Math.max(-lim, Math.min(lim, y));
        }
        el.style.translate = `0 ${y.toFixed(1)}px`;
      });
      if (selo) selo.style.rotate = `${(scrollY * 0.12).toFixed(1)}deg`;
    };
    addEventListener('scroll', () => { if (!agendado) { agendado = true; requestAnimationFrame(move); } }, { passive: true });
    addEventListener('resize', move);
    move();
  }

  /* ---------- Mapa sob demanda (não pesa no carregamento) ---------- */
  const btnMapa = document.querySelector('.mapa-btn');
  if (btnMapa) btnMapa.addEventListener('click', () => {
    const f = document.createElement('iframe');
    f.src = btnMapa.dataset.src;
    f.title = 'Mapa da Reino Encantado Montessori';
    f.loading = 'lazy';
    f.referrerPolicy = 'no-referrer-when-downgrade';
    btnMapa.replaceWith(f);
  });

  /* ---------- Formulário de visita → WhatsApp ---------- */
  const form = document.getElementById('form-visita');
  if (form) form.addEventListener('submit', e => {
    e.preventDefault();
    const f = e.target;
    const nome = f.nome.value.trim(), cr = f.crianca.value.trim(), idade = f.idade.value.trim();
    let msg = `Olá! Meu nome é ${nome} e gostaria de agendar uma visita ao Reino Encantado.`;
    msg += cr ? `\nCriança: ${cr} (${idade})` : `\nIdade da criança: ${idade}`;
    msg += `\nTurno de interesse: ${f.turno.value}\nMelhor horário para a visita: ${f.periodo.value}`;
    const url = `https://wa.me/${WHATS}?text=${encodeURIComponent(msg)}`;
    const w = window.open(url, '_blank');
    if (w) w.opener = null; else location.href = url;
  });
})();
