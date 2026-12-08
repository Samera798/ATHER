(function () {
  const WHATSAPP_NUMBER = '201106257996';
  const GYM_SAMPLE_URL = 'https://samera798.github.io/grove-street-67/';
  const MENU_SAMPLE_URL = 'https://samera798.github.io/ather-menu/';
  const QUIZ_SAMPLE_URL = 'https://samera798.github.io/ather-play-quiz/';
  const AI_BOT_SAMPLE_URL = 'https://samera798.github.io/ather-ai-bot/';
  const MARKET_SAMPLE_URL = 'https://samera798.github.io/ather-market/';
  const THEME_STORAGE_KEY = 'atharThemeMode';

  const SAMPLES_LIST = [
    {
      id: 'menu-qr',
      dept: 'web',
      badge: 'ATHAR WEB • منيو QR',
      title: 'أثر كافيه — منيو QR تفاعلي',
      desc: 'منيو رقمي سريع على الموبايل مع تصفية الأقسام وإرسال الطلب مباشرة إلى واتساب.',
      url: MENU_SAMPLE_URL,
      serviceValue: 'ATHAR WEB — تصميم وتطوير المواقع الإلكترونية'
    },
    {
      id: 'gym-site',
      dept: 'web',
      badge: 'ATHAR WEB • موقع ويب',
      title: 'Grove street 69 — موقع جيم',
      desc: 'موقع تفاعلي لعرض الخدمات والباقات والاشتراكات والتواصل المباشر.',
      url: GYM_SAMPLE_URL,
      serviceValue: 'ATHAR WEB — تصميم وتطوير المواقع الإلكترونية'
    },
    {
      id: 'play-quiz',
      dept: 'play',
      badge: 'ATHAR PLAY • لعبة تفاعلية',
      title: 'تحدي أثر السريع',
      desc: 'لعبة أسئلة تفاعلية سريعة بعدّاد نقاط وتصميم متجاوب لمختلف الشاشات.',
      url: QUIZ_SAMPLE_URL,
      serviceValue: 'ATHAR PLAY — تصميم الألعاب والتجارب التفاعلية'
    },
    {
      id: 'ai-bot',
      dept: 'ai',
      badge: 'ATHAR AI • شات مفتوح',
      title: 'مساعد أثر الذكي — شات تفاعلي',
      desc: 'شات تفاعلي مفتوح يرد على استفسارات الزوار ويوجههم للتواصل المباشر عبر واتساب.',
      url: AI_BOT_SAMPLE_URL,
      serviceValue: 'ATHAR AI — المساعدون الأذكياء وحلول الذكاء الاصطناعي'
    },
    {
      id: 'market-store',
      dept: 'market',
      badge: 'ATHAR MARKET • متجر رقمي',
      title: 'متجر أثر الرقمي',
      desc: 'معاينة وعرض المنتجات والقوالب الرقمية من ATHAR مع طلب مباشر عبر واتساب.',
      url: MARKET_SAMPLE_URL,
      serviceValue: 'ATHAR MARKET — المتجر والمنتجات الرقمية'
    },
    {
      id: 'ai-restore',
      dept: 'ai',
      badge: 'ATHAR AI • ترميم صور',
      title: 'ترميم وتحسين الصور القديمة (قبل وبعد)',
      desc: 'مقارنة بصرية توضح استعادة التفاصيل وتحسين وضوح الصور القديمة بالذكاء الاصطناعي.',
      image: 'restore-sample.jpg',
      serviceValue: 'ATHAR AI — المساعدون الأذكياء وحلول الذكاء الاصطناعي'
    },
    {
      id: 'pizza-ad',
      dept: 'design',
      badge: 'ATHAR DESIGN • إعلان',
      title: 'بوستر إعلان بيتزا بريميوم تيست',
      desc: 'تصميم إعلاني مخصص لمنصات التواصل الاجتماعي لإبراز المنتج ودعوة الجمهور للطلب.',
      image: 'pizza-ad.jpg',
      serviceValue: 'ATHAR DESIGN — التصميم الجرافيكي والإعلانات'
    }
  ];

  const DEPARTMENTS = {
    design: {
      key: 'design',
      enTitle: 'ATHAR DESIGN',
      arTitle: 'التصميم الجرافيكي والإعلانات',
      screenHeadline: 'Visuals that <span class="text-purple-300">command attention</span>',
      screenCaption: 'ATHAR DESIGN — تصميم جرافيكي وهويات بصرية وإعلانات رقمية',
      desc: 'تصميم هويات بصرية، بوسترات إعلانية (مثل بوستر البيتزا)، ومحتوى بصري احترافي يبرز شخصية مشروعك.',
      sampleUrl: '#gallery',
      sampleBtnText: 'استعرض تصاميم ATHAR DESIGN',
    },
    play: {
      key: 'play',
      enTitle: 'ATHAR PLAY',
      arTitle: 'تصميم الألعاب والتجارب التفاعلية',
      screenHeadline: 'Playful worlds <span class="text-purple-300">built to engage</span>',
      screenCaption: 'ATHAR PLAY — تحدي أثر السريع',
      desc: 'ابتكار ألعاب وتجارب تفاعلية ممتعة وسريعة الاستجابة مثل لعبة تحدي أثر السريع.',
      sampleUrl: QUIZ_SAMPLE_URL,
      sampleBtnText: 'جرّب لعبة تحدي أثر السريع 🎮',
    },
    ai: {
      key: 'ai',
      enTitle: 'ATHAR AI',
      arTitle: 'المساعدون الأذكياء وحلول الذكاء الاصطناعي',
      screenHeadline: 'Intelligence that <span class="text-purple-300">scales with you</span>',
      screenCaption: 'ATHAR AI — مساعد أثر الذكي وترميم الصور',
      desc: 'تطوير مساعدين أذكياء عبر شات تفاعلي مفتوح وخدمات ترميم وتحسين الصور القديمة بالذكاء الاصطناعي.',
      sampleUrl: AI_BOT_SAMPLE_URL,
      sampleBtnText: 'جرّب شات ATHAR AI 🤖',
    },
    market: {
      key: 'market',
      enTitle: 'ATHAR MARKET',
      arTitle: 'المتجر والمنتجات الرقمية',
      screenHeadline: 'Digital assets <span class="text-purple-300">ready to launch</span>',
      screenCaption: 'ATHAR MARKET — المتجر والمنتجات الرقمية',
      desc: 'توفير منتجات وقوالب وحلول رقمية جاهزة عبر متجر أثر الرقمي لإطلاق مشروعك بسرعة.',
      sampleUrl: MARKET_SAMPLE_URL,
      sampleBtnText: 'افتح متجر ATHAR MARKET 🛍️',
    },
    web: {
      key: 'web',
      enTitle: 'ATHAR WEB',
      arTitle: 'تصميم وتطوير المواقع الإلكترونية ومنيو QR',
      screenHeadline: 'Digital that <span class="text-purple-300">moves deeper</span>',
      screenCaption: 'ATHAR WEB — موقع الجيم Grove street 69 ومنيو QR التفاعلي',
      desc: 'تصميم وتطوير مواقع إلكترونية مثل موقع الجيم Grove street 69 ومنيو QR التفاعلي للكافيهات والمطاعم.',
      sampleUrl: MENU_SAMPLE_URL,
      sampleBtnText: 'جرّب منيو QR التفاعلي 📱',
    },
  };

  let activeDeptKey = 'web';
  let currentLang = 'en';

  const toastBanner = document.getElementById('toastBanner');
  const toastMessage = document.getElementById('toastMessage');
  let toastTimer = null;

  function showToast(msg) {
    if (!toastBanner || !toastMessage) return;
    toastMessage.textContent = msg;
    toastBanner.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastBanner.classList.add('hidden');
    }, 3200);
  }

  function applyTheme(mode) {
    const isDark = mode === 'dark';
    document.documentElement.classList.toggle('dark', isDark);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, mode);
    } catch (err) {}

    const themeIcon = document.getElementById('themeIcon');
    const themeLabel = document.getElementById('themeLabel');
    if (themeIcon) themeIcon.textContent = isDark ? '☀️' : '🌙';
    if (themeLabel) themeLabel.textContent = isDark ? 'فاتح / Light' : 'داكن / Dark';
  }

  function initTheme() {
    let savedTheme = 'dark';
    try {
      const stored = localStorage.getItem(THEME_STORAGE_KEY);
      if (stored === 'light' || stored === 'dark') savedTheme = stored;
    } catch (err) {}
    applyTheme(savedTheme);
  }

  function buildWhatsAppUrl({ service, clientName, notes }) {
    const lines = [
      'مرحباً فريق أثر (ATHAR) — طلب خدمة جديد:',
      `• الخدمة / القسم: ${service || 'ATHAR WEB'}`,
      `• الاسم / البراند: ${clientName || 'عميل'}`,
      `• التفاصيل: ${notes || 'استفسار عن خدمة رقمية'}`,
    ];
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
  }

  function openWhatsAppOrder({ service, clientName, notes }) {
    const url = buildWhatsAppUrl({ service, clientName, notes });
    showToast('جاري تحويلك إلى واتساب (01106257996) لتأكيد الطلب...');
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  function renderAllSamples(filterDept = 'all') {
    const container = document.getElementById('allSamplesGrid');
    if (!container) return;

    const list = filterDept === 'all'
      ? SAMPLES_LIST
      : SAMPLES_LIST.filter((item) => item.dept === filterDept);

    container.innerHTML = list.map((item) => {
      const mediaContent = item.image
        ? `<img src="${item.image}" alt="${item.title}" class="h-44 w-full object-cover" />`
        : `<div class="flex h-44 w-full flex-col items-center justify-center bg-gradient-to-br from-purple-900/70 via-slate-900 to-teal-900/50 p-4 text-center">
             <span class="rounded-full border border-teal-400/40 bg-teal-400/10 px-3 py-1 text-[11px] font-bold text-teal-300">${item.badge}</span>
             <h4 class="mt-2 font-arabic text-base font-extrabold text-white">${item.title}</h4>
           </div>`;

      const primaryAction = item.url
        ? `<a href="${item.url}" target="_blank" rel="noopener noreferrer" class="flex-1 rounded-xl bg-gradient-to-r from-purple-600 to-teal-500 px-3 py-2 text-center font-arabic text-xs font-extrabold text-white transition hover:opacity-90">معاينة مباشرة ↗</a>`
        : `<button type="button" data-preview-img="${item.image}" data-preview-title="${item.title}" data-preview-desc="${item.desc}" class="sample-img-btn flex-1 rounded-xl bg-gradient-to-r from-purple-600 to-teal-500 px-3 py-2 text-center font-arabic text-xs font-extrabold text-white transition hover:opacity-90">عرض الصورة 🔍</button>`;

      return `
        <article class="dept-card flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10">
          <div>
            ${mediaContent}
            <div class="p-4" dir="rtl">
              <div class="text-[11px] font-bold text-teal-400">${item.badge}</div>
              <h3 class="theme-surface-text mt-1 font-arabic text-sm font-extrabold text-white">${item.title}</h3>
              <p class="theme-sub-text mt-1.5 font-arabic text-xs leading-relaxed text-purple-100/80">${item.desc}</p>
            </div>
          </div>
          <div class="flex gap-2 px-4 pb-4" dir="rtl">
            ${primaryAction}
            <button type="button" data-sample-title="${item.title}" data-sample-service="${item.serviceValue}" class="sample-order-btn rounded-xl border border-white/15 px-3 py-2 font-arabic text-xs font-bold transition hover:border-teal-400">اطلب مثلها</button>
          </div>
        </article>
      `;
    }).join('');

    container.querySelectorAll('.sample-order-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const title = btn.getAttribute('data-sample-title') || '';
        const service = btn.getAttribute('data-sample-service') || 'ATHAR WEB';
        const orderSelect = document.getElementById('orderServiceSelect');
        const notesInput = document.getElementById('orderNotes');
        if (orderSelect) orderSelect.value = service;
        if (notesInput) notesInput.value = `أريد طلب مشروع مشابه لعينة: ${title}`;
        document.getElementById('order-section')?.scrollIntoView({ behavior: 'smooth' });
        showToast(`تم اختيار "${title}" في نموذج الطلب`);
      });
    });

    container.querySelectorAll('.sample-img-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const galleryModal = document.getElementById('galleryModal');
        const titleEl = document.getElementById('galleryModalTitle');
        const capEl = document.getElementById('galleryModalCaption');
        const imgEl = document.getElementById('galleryModalImg');
        if (titleEl) titleEl.textContent = btn.getAttribute('data-preview-title') || '';
        if (capEl) capEl.textContent = btn.getAttribute('data-preview-desc') || '';
        if (imgEl) {
          imgEl.src = btn.getAttribute('data-preview-img') || '';
          imgEl.classList.remove('hidden');
        }
        if (galleryModal) {
          galleryModal.classList.remove('hidden');
          galleryModal.classList.add('flex');
        }
      });
    });
  }

  function setActiveDepartment(deptKey, shouldScroll = false) {
    const dept = DEPARTMENTS[deptKey] || DEPARTMENTS.web;
    activeDeptKey = dept.key;

    const headlineEl = document.getElementById('screenHeadline');
    const captionEl = document.getElementById('screenDeptCaption');
    if (headlineEl) headlineEl.innerHTML = dept.screenHeadline;
    if (captionEl) captionEl.textContent = dept.screenCaption;

    const spotTitle = document.getElementById('spotlightTitle');
    const spotArTitle = document.getElementById('spotlightArabicTitle');
    const spotDesc = document.getElementById('spotlightDesc');
    const spotSampleLink = document.getElementById('spotlightSampleLink');

    if (spotTitle) spotTitle.textContent = dept.enTitle;
    if (spotArTitle) spotArTitle.textContent = `— ${dept.arTitle}`;
    if (spotDesc) spotDesc.textContent = dept.desc;
    if (spotSampleLink) {
      spotSampleLink.href = dept.sampleUrl;
      spotSampleLink.textContent = dept.sampleBtnText;
      if (dept.sampleUrl.startsWith('http')) {
        spotSampleLink.setAttribute('target', '_blank');
        spotSampleLink.setAttribute('rel', 'noopener noreferrer');
      } else {
        spotSampleLink.removeAttribute('target');
      }
    }

    const orderSelect = document.getElementById('orderServiceSelect');
    if (orderSelect) {
      const matchingOption = Array.from(orderSelect.options).find((opt) =>
        opt.value.startsWith(dept.enTitle)
      );
      if (matchingOption) orderSelect.value = matchingOption.value;
    }

    document.querySelectorAll('.hero-dept-pill').forEach((pill) => {
      pill.classList.toggle('screen-pill-active', pill.getAttribute('data-dept') === dept.key);
    });

    document.querySelectorAll('.screen-tab-btn').forEach((btn) => {
      btn.classList.toggle('screen-pill-active', btn.getAttribute('data-screen-tab') === dept.key);
    });

    if (shouldScroll) {
      document.getElementById('deptSpotlight')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }

  function bindEvents() {
    document.getElementById('themeToggleBtn')?.addEventListener('click', () => {
      const nextMode = document.documentElement.classList.contains('dark') ? 'light' : 'dark';
      applyTheme(nextMode);
      showToast(nextMode === 'light' ? 'تم تفعيل الوضع الفاتح' : 'تم تفعيل الوضع الداكن');
    });

    document.querySelectorAll('.sample-filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.sample-filter-btn').forEach((b) =>
          b.classList.remove('bg-purple-600', 'text-white')
        );
        btn.classList.add('bg-purple-600', 'text-white');
        renderAllSamples(btn.getAttribute('data-filter') || 'all');
      });
    });

    document.querySelectorAll('[data-dept]').forEach((el) => {
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        const deptKey = el.getAttribute('data-dept');
        if (deptKey) setActiveDepartment(deptKey, el.classList.contains('dept-card'));
      });
    });

    document.querySelectorAll('[data-screen-tab]').forEach((tabBtn) => {
      tabBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const deptKey = tabBtn.getAttribute('data-screen-tab');
        if (deptKey) setActiveDepartment(deptKey, false);
      });
    });

    document.getElementById('spotlightInquiryBtn')?.addEventListener('click', () => {
      const dept = DEPARTMENTS[activeDeptKey] || DEPARTMENTS.web;
      openWhatsAppOrder({
        service: `${dept.enTitle} — ${dept.arTitle}`,
        clientName: 'عميل من موقع أثر',
        notes: `أرغب في طلب خدمة ${dept.arTitle}`,
      });
    });

    document.getElementById('directOrderForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const service = document.getElementById('orderServiceSelect')?.value || 'ATHAR WEB';
      const clientName = document.getElementById('orderClientName')?.value.trim() || '';
      const notes = document.getElementById('orderNotes')?.value.trim() || '';
      if (!clientName || !notes) {
        showToast('يرجى إدخال الاسم وتفاصيل المشروع أولاً.');
        return;
      }
      openWhatsAppOrder({ service, clientName, notes });
    });

    const galleryModal = document.getElementById('galleryModal');
    document.getElementById('closeGalleryBtn')?.addEventListener('click', () => {
      galleryModal?.classList.add('hidden');
      galleryModal?.classList.remove('flex');
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    bindEvents();
    setActiveDepartment('web', false);
    renderAllSamples('all');
  });
})();