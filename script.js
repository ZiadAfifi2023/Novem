const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.main-nav');
const contactEmail = 'zeiad.el3afify@gmail.com';

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const isEnglishPage = document.documentElement.lang === 'en';

const musicAudio = document.createElement('audio');
musicAudio.preload = 'none';
musicAudio.loop = true;
musicAudio.volume = 0.14;
musicAudio.src = new URL(
  `${isEnglishPage ? '../' : ''}Stock-Waves%20-%20Peaceful%20Corporate%20%5BNo%20Copyright%20Background%20Music%5D.mp3`,
  window.location.href,
).href;

const musicControl = document.createElement('div');
musicControl.className = 'music-control';
musicControl.setAttribute('role', 'group');
musicControl.setAttribute('aria-label', isEnglishPage ? 'Background music controls' : 'التحكم في موسيقى الخلفية');
const musicButton = document.createElement('button');
musicButton.className = 'music-button';
musicButton.type = 'button';
musicButton.setAttribute('aria-pressed', 'false');
musicButton.innerHTML = `<span class="music-symbol" aria-hidden="true">♫</span><span class="music-label">${isEnglishPage ? 'Play music' : 'تشغيل الموسيقى'}</span>`;
const musicCredit = document.createElement('a');
musicCredit.className = 'music-credit';
musicCredit.href = 'https://protunes.net/product/peaceful-corporate/';
musicCredit.target = '_blank';
musicCredit.rel = 'noreferrer';
musicCredit.textContent = isEnglishPage ? 'Peaceful Corporate · Stock-Waves' : 'Peaceful Corporate · Stock-Waves';
musicControl.append(musicButton, musicCredit);
document.body.append(musicControl);

musicButton.addEventListener('click', async () => {
  if (musicAudio.paused) {
    try {
      await musicAudio.play();
      musicButton.setAttribute('aria-pressed', 'true');
      musicButton.querySelector('.music-label').textContent = isEnglishPage ? 'Pause music' : 'إيقاف الموسيقى';
      musicButton.querySelector('.music-symbol').textContent = 'Ⅱ';
    } catch {
      musicButton.querySelector('.music-label').textContent = isEnglishPage ? 'Could not play audio' : 'تعذّر تشغيل الصوت';
    }
  } else {
    musicAudio.pause();
    musicButton.setAttribute('aria-pressed', 'false');
    musicButton.querySelector('.music-label').textContent = isEnglishPage ? 'Play music' : 'تشغيل الموسيقى';
    musicButton.querySelector('.music-symbol').textContent = '♫';
  }
});

if (menuButton && navigation) {
  menuButton.addEventListener('click', () => {
    const isOpen = navigation.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
  });

  navigation.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navigation.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
    });
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && navigation.classList.contains('open')) {
      navigation.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.focus();
    }
  });
}

const siteHeader = document.querySelector('.site-header');
const updateHeader = () => siteHeader?.classList.toggle('is-scrolled', window.scrollY > 24);
updateHeader();
window.addEventListener('scroll', updateHeader, { passive: true });

const serviceTabs = [...document.querySelectorAll('.architecture-tab')];
const architecturePanel = document.querySelector('.architecture-panel');
const serviceContent = {
  build: {
    number: '01', title: 'أسّس ما يحتاجه العمل.',
    description: 'نرتب الهيكل والمسؤوليات والأنظمة المالية والضوابط والإجراءات، ونساعد في اختيار ERP وتنفيذه.',
    tags: ['الهيكل التنظيمي', 'الأنظمة المالية', 'الضوابط الداخلية', 'ERP'],
    href: 'services.html#build', link: 'تفاصيل التأسيس',
  },
  transform: {
    number: '02', title: 'طوّر ما لديك.',
    description: 'نحسن العمليات والأنظمة القائمة، وندعم إعادة الهيكلة وتطوير الضوابط وترحيل ERP ودمج الذكاء الاصطناعي عند ملاءمته.',
    tags: ['تحسين العمليات', 'إعادة الهيكلة', 'ترحيل ERP', 'الذكاء الاصطناعي'],
    href: 'services.html#transform', link: 'تفاصيل التطوير والتحول',
  },
  operate: {
    number: '03', title: 'شغّل البنية وحسّنها.',
    description: 'ندعم تشغيل ERP والأنظمة الداخلية، ومتابعة الأداء المالي والتشغيلي، والتحسين المستمر للإجراءات.',
    tags: ['تشغيل ERP', 'إدارة الأنظمة', 'متابعة الأداء', 'تحسين مستمر'],
    href: 'services.html#operate', link: 'تفاصيل التشغيل',
  },
};
const englishServiceContent = {
  build: {
    number: '01', title: 'Establish what your business needs.',
    description: 'We organize structure and responsibilities, financial systems, controls, and procedures, and help select and implement ERP.',
    tags: ['Organization', 'Finance systems', 'Internal controls', 'ERP'],
    href: 'services.html#build', link: 'Explore Build',
  },
  transform: {
    number: '02', title: 'Improve what you have.',
    description: 'We improve existing processes and systems, support restructuring and control development, and identify suitable ERP migration and AI opportunities.',
    tags: ['Process improvement', 'Restructuring', 'ERP migration', 'AI opportunities'],
    href: 'services.html#transform', link: 'Explore Transform',
  },
  operate: {
    number: '03', title: 'Operate and improve your infrastructure.',
    description: 'We support ERP and internal systems, monitor financial and operational performance, and continuously improve procedures.',
    tags: ['ERP operations', 'Systems management', 'Performance monitoring', 'Continuous improvement'],
    href: 'services.html#operate', link: 'Explore Operate',
  },
};
const activeServiceContent = document.documentElement.lang === 'en' ? englishServiceContent : serviceContent;

serviceTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    const selected = tab.dataset.service;
    const content = activeServiceContent[selected];
    if (!content || !architecturePanel) return;
    serviceTabs.forEach((item) => {
      const active = item === tab;
      item.classList.toggle('active', active);
      item.setAttribute('aria-selected', String(active));
      item.tabIndex = active ? 0 : -1;
    });
    architecturePanel.classList.add('is-changing');
    window.setTimeout(() => {
      architecturePanel.dataset.serviceVisual = selected;
      architecturePanel.setAttribute('aria-labelledby', `tab-${selected}`);
      architecturePanel.querySelector('.architecture-kicker').textContent = `${content.number} / ${selected.toUpperCase()}`;
      architecturePanel.querySelector('h3').textContent = content.title;
      architecturePanel.querySelector('.architecture-description').textContent = content.description;
      architecturePanel.querySelector('.architecture-tags').innerHTML = content.tags.map((tag) => `<span>${tag}</span>`).join('');
      const link = architecturePanel.querySelector('.under-link');
      link.href = content.href;
      link.innerHTML = `${content.link} <span>↙</span>`;
      architecturePanel.classList.remove('is-changing');
    }, reducedMotion ? 0 : 160);
  });
});

serviceTabs.forEach((tab, index) => tab.addEventListener('keydown', (event) => {
  if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
  event.preventDefault();
  const next = serviceTabs[(index + (event.key === 'ArrowRight' ? 1 : -1) + serviceTabs.length) % serviceTabs.length];
  next.focus();
  next.click();
}));

if (!reducedMotion && 'IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.section-heading, .about-grid, .service-card, .step, .architecture-panel, .clarity-grid, .detail-service, .insight-card, .value-grid article').forEach((element) => {
    element.classList.add('reveal');
    revealObserver.observe(element);
  });
}

document.querySelectorAll('#year, [data-year]').forEach((element) => {
  element.textContent = new Date().getFullYear();
});

const contactForm = document.querySelector('#contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const isEnglish = document.documentElement.lang === 'en';
    const subject = encodeURIComponent(isEnglish
      ? `Inquiry from ${form.get('name')} — ${form.get('service')}`
      : `استفسار من ${form.get('name')} — ${form.get('service')}`);
    const company = form.get('company') ? `\n${isEnglish ? 'Company' : 'الشركة'}: ${form.get('company')}` : '';
    const body = encodeURIComponent(isEnglish
      ? `Name: ${form.get('name')}\nEmail: ${form.get('email')}${company}\nCompany size: ${form.get('size') || '—'}\nArea of interest: ${form.get('service')}\n\nMessage:\n${form.get('message') || '—'}`
      : `الاسم: ${form.get('name')}\nالبريد الإلكتروني: ${form.get('email')}${company}\nحجم الشركة: ${form.get('size') || '—'}\nمحور الاهتمام: ${form.get('service')}\n\nالرسالة:\n${form.get('message') || '—'}`);
    const note = document.querySelector('#form-note');
    note.textContent = isEnglish
      ? 'A message to NOVEM is ready in your email app. Review and send it.'
      : 'تم إعداد رسالة إلى NOVEM في تطبيق البريد لديك. راجعها ثم أرسلها.';
    window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
  });
}
