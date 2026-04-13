/* ═══════════════════════════════════════════════
   TENGER PARTNERS — Shared JavaScript
   ═══════════════════════════════════════════════ */

/* ─── Language Toggle ─── */
function setLang(lang) {
  document.body.classList.toggle('mn', lang === 'mn');
  document.querySelectorAll('.lang-btn').forEach((btn, i) => {
    btn.classList.toggle('active', (i === 0 && lang === 'en') || (i === 1 && lang === 'mn'));
  });
  localStorage.setItem('tp-lang', lang);
  // update html lang attr
  document.documentElement.lang = lang === 'mn' ? 'mn' : 'en';
}
(function initLang() {
  const saved = localStorage.getItem('tp-lang');
  if (saved === 'mn') setLang('mn');
})();

/* ─── Header Scroll ─── */
(function initHeader() {
  const header = document.getElementById('header');
  if (!header) return;
  const check = () => header.classList.toggle('scrolled', window.scrollY > 40);
  window.addEventListener('scroll', check, { passive: true });
  check();
})();

/* ─── Mobile Menu ─── */
let _menuOpen = false;
function toggleMenu() {
  _menuOpen = !_menuOpen;
  document.getElementById('mobileNav')?.classList.toggle('open', _menuOpen);
  document.body.style.overflow = _menuOpen ? 'hidden' : '';
}
// Close on outside click
document.addEventListener('click', e => {
  if (_menuOpen && !e.target.closest('#mobileNav') && !e.target.closest('#hamburger')) {
    _menuOpen = false;
    document.getElementById('mobileNav')?.classList.remove('open');
    document.body.style.overflow = '';
  }
});

/* ─── Scroll Reveal ─── */
(function initReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
  }, { threshold: 0.08, rootMargin: '0px 0px -32px 0px' });
  els.forEach(el => obs.observe(el));
})();

/* ─── Smooth Scroll ─── */
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const id = link.getAttribute('href').slice(1);
      if (!id) return;
      const target = document.getElementById(id);
      if (target) {
        e.preventDefault();
        window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - 80, behavior: 'smooth' });
        if (_menuOpen) toggleMenu();
      }
    });
  });
})();

/* ─── Active Nav Link ─── */
(function markActiveNav() {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('nav a, .mobile-nav a').forEach(a => {
    const href = a.getAttribute('href')?.split('/').pop() || '';
    if (href === path) a.classList.add('active');
  });
})();

/* ─── Contact Form ─── */
function handleSubmit(e) {
  e.preventDefault();
  const btn = e.target.querySelector('[type=submit]');
  const isMn = document.body.classList.contains('mn');
  btn.innerHTML = isMn ? 'Илгээж байна…' : 'Sending…';
  btn.disabled = true;
  setTimeout(() => {
    btn.innerHTML = isMn ? '✓ Амжилттай илгээгдлээ!' : '✓ Message Sent!';
    btn.style.background = '#1e6e46';
    btn.style.color = '#fff';
    setTimeout(() => {
      btn.innerHTML = `<span data-en>Send Message →</span><span data-mn>Мессеж илгээх →</span>`;
      btn.style.background = '';
      btn.style.color = '';
      btn.disabled = false;
      e.target.reset();
    }, 3200);
  }, 1200);
}

/* ─── News from LocalStorage ─── */
const DEFAULT_NEWS = [
  {
    id: 1, date: '2026-04-08', author: 'Б. Тэнгэрбаяр',
    categoryEn: 'Legal Update', categoryMn: 'Хуулийн Мэдээлэл',
    titleEn: "Mongolia's New Foreign Investment Law: What International Investors Must Know in 2026",
    titleMn: "Монголын Гадаадын Хөрөнгө Оруулалтын Шинэ Хууль: 2026 онд олон улсын хөрөнгө оруулагчид юу мэдэх ёстой вэ",
    excerptEn: "The amended law introduces new sector-specific restrictions, enhanced transparency requirements, and streamlined approval processes for foreign investors entering Mongolia's strategic sectors.",
    excerptMn: "Нэмэлт өөрчлөлт оруулсан хуулиар стратегийн салбарт нэвтрэх гадаадын хөрөнгө оруулагчдад хамаарах шинэ хязгаарлалт, ил тод байдлын нэмэгдсэн шаардлага болон хялбаршуулсан зөвшөөрлийн журам нэвтэрлээ.",
    imageUrl: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800&q=80'
  },
  {
    id: 2, date: '2026-03-22', author: 'Х. Нарантуяа',
    categoryEn: 'Mining Law', categoryMn: 'Уул Уурхайн Хууль',
    titleEn: "2026 Mining License Renewal: Key Deadlines and Compliance Steps",
    titleMn: "2026 оны Уурхайн Лиценз Сунгалт: Гол хугацаа ба нийцлийн алхамууд",
    excerptEn: "Annual renewal requirements and recent regulatory changes affecting license holders across the Gobi and Central Mongolia regions.",
    excerptMn: "Говь болон Төв Монголын бүс нутгийн лиценз эзэмшигчдэд нөлөөлж буй жилийн сунгалтын шаардлага болон зохицуулалтын шинэ өөрчлөлтүүд.",
    imageUrl: 'https://images.unsplash.com/photo-1589994965851-a8f479c573a9?w=600&q=80'
  },
  {
    id: 3, date: '2026-02-14', author: 'Д. Энхболд',
    categoryEn: 'Banking & Finance', categoryMn: 'Банк ба Санхүү',
    titleEn: "Bank of Mongolia Releases New Fintech Licensing Framework",
    titleMn: "Монголбанк Финтек Лицензийн Шинэ Тогтолцоог Батлан Гаргалаа",
    excerptEn: "The new framework significantly expands the scope for digital payment providers and e-money institutions operating in Mongolia.",
    excerptMn: "Шинэ тогтолцоо нь Монгол улсад үйл ажиллагаа явуулдаг цифрийн төлбөрийн үйлчилгээ үзүүлэгчид болон цахим мөнгөний байгууллагуудын хамрах хүрээг мэдэгдэхүйц өргөтгөлөө.",
    imageUrl: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&q=80'
  }
];

function getNews() {
  try {
    const stored = localStorage.getItem('tp_news');
    if (stored) return JSON.parse(stored);
  } catch(e) {}
  localStorage.setItem('tp_news', JSON.stringify(DEFAULT_NEWS));
  return DEFAULT_NEWS;
}

function formatDate(dateStr, lang) {
  const d = new Date(dateStr + 'T00:00:00');
  if (lang === 'mn') {
    return `${d.getFullYear()} оны ${d.getMonth()+1}-р сарын ${d.getDate()}`;
  }
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
}
