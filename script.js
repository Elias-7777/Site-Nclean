{
// ===== Configuração =====
// Número do WhatsApp: só dígitos, com DDI + DDD (ex.: 5531999999999).
// Vazio = o WhatsApp abre pedindo para escolher o contato (útil na prévia).
const WHATSAPP = ''; // [confirmar número com a NClean]

const waUrl = msg => `https://wa.me/${WHATSAPP.replace(/\D/g, '')}?text=${encodeURIComponent(msg)}`;
const bindWa = el => { el.href = waUrl(el.dataset.wa || ''); el.target = '_blank'; el.rel = 'noopener'; };
const bindAll = () => document.querySelectorAll('[data-wa]').forEach(bindWa);

// ===== Menu do celular =====
const burger = document.getElementById('burger');
const nav = document.getElementById('nav');
const setMenu = open => {
  nav.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', open);
  burger.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
};
burger.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

// ===== Hero interativo por perfil =====
const perfis = [
  { t: 'Resíduos industriais como fonte de nutrientes',
    p: 'Caracterizamos os resíduos da sua operação e desenvolvemos rotas para recuperar o nitrogênio presente neles, reduzindo o passivo ambiental e gerando valor a partir do descarte.',
    b: 'Solicitar análise de resíduo',
    m: 'Olá! Represento uma indústria e gostaria de solicitar uma análise de resíduo.' },
  { t: 'P&D e validação agronômica com rigor científico',
    p: 'Desenvolvimento de formulações e ensaios de eficiência agronômica conduzidos por pesquisadores em ciência do solo, em laboratório, unidade piloto e campo.',
    b: 'Solicitar proposta técnica',
    m: 'Olá! Represento uma empresa de fertilizantes e gostaria de uma proposta de P&D ou validação.' },
  { t: 'Fertilizantes desenvolvidos a partir da pesquisa',
    p: 'Nutrientes recuperados de resíduos e transformados em fertilizantes avaliados em escala piloto e em condições reais de campo.',
    b: 'Conhecer as soluções',
    m: 'Olá! Sou produtor/cooperativa e gostaria de conhecer as soluções da NClean.' }
];
const tabs = [...document.querySelectorAll('.tabs [role=tab]')];
const heroT = document.getElementById('hero-t');
const heroP = document.getElementById('hero-p');
const heroB = document.getElementById('hero-b');
const heroBt = document.getElementById('hero-bt');
const setPerfil = i => {
  const d = perfis[i];
  tabs.forEach((t, j) => { t.setAttribute('aria-selected', j === i); t.tabIndex = j === i ? 0 : -1; });
  heroT.textContent = d.t; heroP.textContent = d.p; heroBt.textContent = d.b;
  heroB.dataset.wa = d.m; bindWa(heroB);
};
tabs.forEach((t, i) => {
  t.addEventListener('click', () => setPerfil(i));
  t.addEventListener('keydown', e => {
    const k = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!k) return;
    const n = (i + k + tabs.length) % tabs.length;
    tabs[n].focus(); setPerfil(n);
  });
});

// ===== Ciclo "Como atuamos" =====
const etapas = [
  { n: 'Caracterização', s: 'do resíduo', h: 'Caracterização', p: 'Coleta e análise do resíduo para identificar seu potencial nutricional.', m: 'Olá! Gostaria de conversar sobre a caracterização do nosso resíduo.' },
  { n: 'Recuperação', s: 'de nitrogênio', h: 'Recuperação', p: 'Definição e operação do processo de captura do nitrogênio, em escala piloto.', m: 'Olá! Gostaria de informações sobre recuperação de nitrogênio.' },
  { n: 'Desenvolvimento', s: 'do fertilizante', h: 'Desenvolvimento', p: 'Formulação do fertilizante a partir do nutriente recuperado.', m: 'Olá! Gostaria de conversar sobre um projeto de P&D em fertilizantes.' },
  { n: 'Validação', s: 'agronômica', h: 'Validação', p: 'Ensaios agronômicos e entrega de relatório técnico.', m: 'Olá! Gostaria de solicitar um ensaio de validação de fertilizante.' }
];
const pos = [[280, 84], [476, 280], [280, 476], [84, 280]];
const stepsG = document.getElementById('steps');
stepsG.innerHTML = etapas.map((e, i) => `
  <g class="step" tabindex="0" role="button" data-i="${i}" aria-label="Etapa ${i + 1}: ${e.h}">
    <circle class="bg" cx="${pos[i][0]}" cy="${pos[i][1]}" r="74" fill="#fff" stroke="#89C244" stroke-width="4"/>
    <text class="st-t" x="${pos[i][0]}" y="${pos[i][1] - 2}" text-anchor="middle">${e.n}</text>
    <text class="st-s" x="${pos[i][0]}" y="${pos[i][1] + 20}" text-anchor="middle">${e.s}</text>
  </g>`).join('');
const steps = [...stepsG.querySelectorAll('.step')];
const ciH = document.getElementById('ci-h');
const ciP = document.getElementById('ci-p');
const ciB = document.getElementById('ci-b');
let cur = 0, timer = null;
const setStep = i => {
  cur = i;
  steps.forEach((s, j) => s.classList.toggle('act', j === i));
  ciH.textContent = `${i + 1}. ${etapas[i].h}`;
  ciP.textContent = etapas[i].p;
  ciB.dataset.wa = etapas[i].m; bindWa(ciB);
};
const stopAuto = () => { clearInterval(timer); timer = null; };
steps.forEach((s, i) => {
  s.addEventListener('click', () => { stopAuto(); setStep(i); });
  s.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); stopAuto(); setStep(i); } });
});
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const ring = document.querySelector('.ring');
if (!reduce && 'IntersectionObserver' in window) {
  const ringObs = new IntersectionObserver(([en]) => {
    if (en.isIntersecting && timer === null && ring.dataset.manual !== '1') timer = setInterval(() => setStep((cur + 1) % etapas.length), 3500);
    else if (!en.isIntersecting) stopAuto();
  }, { threshold: .3 });
  ringObs.observe(ring);
  ring.addEventListener('click', () => { ring.dataset.manual = '1'; });
}

// ===== Equipe (espaços reservados) =====
const equipe = [1, 2, 3, 4].map(n => ({ nome: `[Nome ${n}]`, form: '[Formação]', papel: '[Função na NClean]' }));
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
document.getElementById('team').innerHTML = equipe.map(p => `
  <article class="person">
    <div class="ph">Foto de ${esc(p.nome)}<br>(autorizada)</div>
    <div><h3>${esc(p.nome)}</h3><p>${esc(p.form)}</p><p>${esc(p.papel)}</p></div>
  </article>`).join('');

// ===== Formulário → WhatsApp =====
const form = document.getElementById('form');
const err = document.getElementById('f-err');
const fb = document.getElementById('f-fallback');
const fLink = document.getElementById('f-link');
form.addEventListener('submit', e => {
  e.preventDefault();
  const v = id => document.getElementById(id).value.trim();
  const nome = v('f-nome'), emp = v('f-emp'), mail = v('f-mail'), area = v('f-area');
  if (!nome || !emp || !/^\S+@\S+\.\S+$/.test(mail)) {
    err.textContent = 'Preencha nome, empresa e um e-mail válido.';
    (!nome ? form.elements.nome : !emp ? form.elements.empresa : form.elements.email).focus();
    return;
  }
  err.textContent = '';
  const url = waUrl(`Olá! Sou ${nome}, da ${emp}. Tenho interesse em ${area}. E-mail para contato: ${mail}.`);
  fLink.href = url; fLink.target = '_blank'; fLink.rel = 'noopener';
  fb.hidden = false;
  // Dentro de uma moldura de prévia (iframe), não redireciona: fica só o link de reserva.
  if (window.self === window.top) window.open(url, '_blank', 'noopener');
});

setPerfil(0);
setStep(0);
bindAll();
}
