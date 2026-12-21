/* =========================================================
   لمسة عافية — script.js
   ========================================================= */

/* ---------- إعدادات التواصل: عدّل القيم هنا فقط ---------- */
const CONFIG = {
  whatsapp: '966XXXXXXXXX',        // رقم الواتساب بالصيغة الدولية بدون + (مثال: 966501234567)
  phone:    '+966 XX XXX XXXX',    // الرقم الظاهر في الفوتر
  email:    'info@l3afia.com',
  social: {
    instagram: '#',
    facebook:  '#',
    tiktok:    '#',
    snapchat:  '#',
  },
};

/* ---------- ربط روابط الواتساب والتواصل ---------- */
function bindWa() {
  document.querySelectorAll('[data-wa]').forEach((el) => {
    const text = encodeURIComponent(el.dataset.wa);
    el.href = `https://wa.me/${CONFIG.whatsapp}?text=${text}`;
    el.target = '_blank';
    el.rel = 'noopener';
  });
}
bindWa();
window.L3 = { CONFIG, bindWa };   // بتستخدمها صفحة الحجز

const phoneEl = document.getElementById('footerPhone');
if (phoneEl) { phoneEl.textContent = CONFIG.phone; phoneEl.href = 'tel:' + CONFIG.phone.replace(/\s/g, ''); }
const mailEl = document.getElementById('footerMail');
if (mailEl) { mailEl.textContent = CONFIG.email; mailEl.href = 'mailto:' + CONFIG.email; }
document.querySelectorAll('[data-social]').forEach((el) => { el.href = CONFIG.social[el.dataset.social] || '#'; });

/* ---------- Header: خلفية زجاجية عند النزول ---------- */
const header = document.getElementById('siteHeader');
const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 40);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

/* ---------- قائمة الموبايل ---------- */
const toggle = document.getElementById('menuToggle');
const nav = document.getElementById('mainNav');
const setMenu = (open) => {
  nav.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', String(open));
};
toggle.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

/* ---------- ظهور العناصر بنعومة مع الـ scroll ---------- */
const revealItems = document.querySelectorAll('[data-reveal]');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add('in'); io.unobserve(entry.target); }
    });
  }, { threshold: 0.18, rootMargin: '0px 0px -6% 0px' });
  revealItems.forEach((el) => io.observe(el));
} else {
  revealItems.forEach((el) => el.classList.add('in'));
}

/* ---------- تمييز الرابط النشط في القائمة ---------- */
const sections = {
  home: document.getElementById('home'),
  services: document.getElementById('services'),
  categories: document.getElementById('categories'),
};
const links = nav.querySelectorAll('[data-link]');
if ('IntersectionObserver' in window) {
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const id = entry.target.id;
      links.forEach((a) => a.classList.toggle('active', a.dataset.link === id));
    });
  }, { threshold: 0.35 });
  Object.values(sections).forEach((s) => s && spy.observe(s));
}

/* ---------- Parallax خفيف جداً للهيرو (يوقف لو المستخدم مفعّل تقليل الحركة) ---------- */
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const heroBg = document.querySelector('.hero-bg');
if (heroBg && !reduce) {
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      if (window.scrollY < 900) heroBg.style.transform = `translate3d(0, ${window.scrollY * 0.18}px, 0)`;
      ticking = false;
    });
  }, { passive: true });
}

/* ---------- كروت الفئات (رجالي / نسائي / منزلي): الكارت كله بيفتح صفحة القسم ---------- */
document.querySelectorAll('.cat-card').forEach((card) => {
  const link = card.querySelector('a[href]');
  if (!link) return;
  card.addEventListener('click', (e) => {
    if (e.target.closest('a')) return;           // الزرار نفسه بيشتغل عادي
    if (e.metaKey || e.ctrlKey) { window.open(link.href, '_blank'); return; }
    window.location.href = link.href;
  });
});
