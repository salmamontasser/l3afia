/* =========================================================
   لمسة عافية — booking.js (صفحة الحجز)
   اختيار القسم والخدمة، وتجهيز رسالة الواتساب
   ========================================================= */
(function () {
  const CATS = { men: 'رجالي', women: 'نسائي', home: 'منزلي' };

  // الخدمات الأساسية (زي التصميم) + خدمات التجميل بتظهر للنسائي والمنزلي بس
  const SERVICES = [
    { id: 'moroccan', name: 'حمام مغربي عادي',  icon: 1 },
    { id: 'stones',   name: 'مساج أحجار ساخنة', icon: 2 },
    { id: 'therapy',  name: 'مساج علاجي',       icon: 3 },
    { id: 'relax',    name: 'مساج ريلاكس',      icon: 4 },
    { id: 'pedicure', name: 'بديكير',            icon: 5 },
    { id: 'royal',    name: 'حمام مغربي ملكي',  icon: 6 },
    { id: 'cupping',  name: 'مساج كاسات هواء',  icon: 7 },
    { id: 'wood',     name: 'مساج أخشاب',       icon: 8 },
    { id: 'turkish',  name: 'حمام تركي',         icon: 6 },
    { id: 'wax',      name: 'واكس',              icon: 4, beauty: true },
    { id: 'hair',     name: 'تسريحات شعر',       icon: 4, beauty: true },
    { id: 'makeup',   name: 'ميك اب',            icon: 4, beauty: true },
    { id: 'lashes',   name: 'تركيب رموش',        icon: 4, beauty: true },
    { id: 'nails',    name: 'تركيب أظافر',       icon: 5, beauty: true },
    { id: 'skin',     name: 'نضارة بشرة',        icon: 4, beauty: true },
  ];

  const state = { cat: null, service: null };
  const catGrid = document.getElementById('catGrid');
  const svcGrid = document.getElementById('svcGrid');
  const note = document.getElementById('svcNote');
  const summary = document.getElementById('pickSummary');
  const planBtns = document.querySelectorAll('[data-plan]');

  const byId = (id) => SERVICES.find((s) => s.id === id);
  const visible = () => SERVICES.filter((s) => !s.beauty || state.cat === 'women' || state.cat === 'home');

  function renderServices() {
    // لو الخدمة المختارة مش متاحة في القسم الجديد نشيلها
    if (state.service && !visible().some((s) => s.id === state.service)) state.service = null;
    svcGrid.innerHTML = '';
    visible().forEach((s) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'pick' + (s.id === state.service ? ' is-on' : '');
      b.dataset.service = s.id;
      b.setAttribute('aria-pressed', String(s.id === state.service));
      b.innerHTML = `<span class="service-icon"><img src="assets/icons/icon${s.icon}.svg" alt=""></span><span>${s.name}</span>`;
      svcGrid.appendChild(b);
    });
    note.hidden = state.cat === 'women' || state.cat === 'home';
  }

  function renderCats() {
    catGrid.querySelectorAll('.pick').forEach((b) => {
      const on = b.dataset.cat === state.cat;
      b.classList.toggle('is-on', on);
      b.setAttribute('aria-pressed', String(on));
    });
  }

  function updateSummary() {
    const cat = state.cat ? CATS[state.cat] : null;
    const svc = state.service ? byId(state.service).name : null;
    if (!cat && !svc) {
      summary.innerHTML = 'اختر القسم والخدمة فوق، وهنجهّز لك رسالة الحجز على واتساب جاهزة.';
    } else {
      const parts = [];
      if (cat) parts.push(`القسم: <b>${cat}</b>`);
      if (svc) parts.push(`الخدمة: <b>${svc}</b>`);
      summary.innerHTML = 'اختيارك — ' + parts.join(' • ');
    }
    const what = [svc ? `خدمة ${svc}` : 'جلسة', cat ? `في قسم ${cat}` : ''].filter(Boolean).join(' ');
    planBtns.forEach((a) => {
      a.dataset.wa = a.dataset.plan === 'in'
        ? `مرحباً، أود حجز ${what} مع الدفع في المكان`
        : `مرحباً، أود حجز ${what} والدفع عبر الموقع للاستفادة من خصم 15٪`;
    });
    if (window.L3) window.L3.bindWa();
  }

  function refresh() { renderCats(); renderServices(); updateSummary(); }

  catGrid.addEventListener('click', (e) => {
    const b = e.target.closest('[data-cat]');
    if (!b) return;
    state.cat = b.dataset.cat;
    refresh();
    document.getElementById('step-2').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  svcGrid.addEventListener('click', (e) => {
    const b = e.target.closest('[data-service]');
    if (!b) return;
    state.service = b.dataset.service;
    renderServices();
    updateSummary();
    document.getElementById('booking').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  /* اختيار جاهز جاي من الصفحات التانية: booking.html?cat=women&service=wax */
  const q = new URLSearchParams(location.search);
  const qc = q.get('cat'), qs = q.get('service');
  if (qc && CATS[qc]) state.cat = qc;
  if (qs && byId(qs)) state.service = qs;
  refresh();
  if (qc || qs) setTimeout(() => document.getElementById('steps').scrollIntoView({ behavior: 'smooth', block: 'start' }), 400);
})();
