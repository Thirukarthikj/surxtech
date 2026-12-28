document.documentElement.classList.add('js-enabled');
const surxScriptUrl = document.currentScript.src;
document.addEventListener('DOMContentLoaded', () => {
  // Configure the real GA4 ID in the page's ga4-measurement-id meta tag.
  // Call this after the site's consent requirements have been met.
  window.enableSurxAnalytics = () => {
    const id = document.querySelector('meta[name="ga4-measurement-id"]')?.content.trim();
    if (!id || !/^G-[A-Z0-9]+$/.test(id) || window.gtag) return;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', id, {
      page_location: location.origin + location.pathname,
      page_referrer: document.referrer ? new URL(document.referrer).origin : '',
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
    });
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(id);
    document.head.appendChild(script);
  };

  const consentKey = 'surxtech-analytics-consent';
  const readConsent = () => {
    try { return localStorage.getItem(consentKey); } catch { return null; }
  };
  const saveConsent = (value) => {
    try { localStorage.setItem(consentKey, value); } catch { /* Storage may be unavailable. */ }
  };
  const banner = document.createElement('section');
  banner.className = 'consent-banner';
  banner.setAttribute('aria-label', 'Analytics preferences');
  banner.innerHTML = '<p>May we use Google Analytics to understand website visits and enquiries? <a href="' +
    new URL('../privacy.html', surxScriptUrl).href +
    '">Privacy notice</a></p><div><button type="button" data-consent="reject">Decline</button><button type="button" data-consent="accept">Allow analytics</button></div>';
  const preference = readConsent();
  if (preference === 'accept') window.enableSurxAnalytics();
  if (!preference) document.body.appendChild(banner);
  banner.addEventListener('click', (event) => {
    const choice = event.target.closest('[data-consent]')?.dataset.consent;
    if (!choice) return;
    saveConsent(choice);
    banner.remove();
    if (choice === 'accept') window.enableSurxAnalytics();
  });
  document.querySelectorAll('[data-analytics-settings]').forEach((button) => {
    button.addEventListener('click', () => {
      if (readConsent() === 'accept') {
        const id = document.querySelector('meta[name="ga4-measurement-id"]')?.content.trim();
        if (id) window['ga-disable-' + id] = true;
        document.cookie.split(';').map(cookie => cookie.split('=')[0].trim())
          .filter(name => /^_ga(?:_|$)/.test(name))
          .forEach(name => {
            document.cookie = name + '=; Max-Age=0; path=/; SameSite=Lax';
            document.cookie = name + '=; Max-Age=0; path=/; domain=' + location.hostname + '; SameSite=Lax';
            document.cookie = name + '=; Max-Age=0; path=/; domain=.surxtech.com; SameSite=Lax';
          });
        saveConsent('reject');
        location.reload();
      } else if (!banner.isConnected) {
        document.body.appendChild(banner);
        banner.querySelector('button')?.focus();
      }
    });
  });
  const trackEvent = (name, params = {}) => {
    if (typeof window.gtag === 'function') {
      window.gtag('event', name, params);
    } else if (Array.isArray(window.dataLayer)) {
      window.dataLayer.push({ event: name, ...params });
    }
  };

  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav-links');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      document.body.classList.toggle('menu-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
      toggle.textContent = open ? '×' : '☰';
    });
    nav.querySelectorAll('a').forEach((a) =>
      a.addEventListener('click', () => {
        nav.classList.remove('open');
        document.body.classList.remove('menu-open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Open navigation');
        toggle.textContent = '☰';
      })
    );
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && nav?.classList.contains('open')) toggle.click();
  });
  window.matchMedia('(min-width: 1101px)').addEventListener('change', (event) => {
    if (event.matches && nav?.classList.contains('open')) toggle.click();
  });

  const normalizePath = (value) => value.replace(/index\.html$/, '').replace(/\/$/, '') || '/';
  const current = normalizePath(location.pathname);
  document.querySelectorAll('.nav-links a').forEach((a) => {
    if (normalizePath(new URL(a.href).pathname) === current) {
      a.classList.add('active');
      a.setAttribute('aria-current', 'page');
    }
  });

  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.remove('is-pending');
            e.target.classList.add('visible');
            observer.unobserve(e.target);
          }
        }),
      { threshold: 0.12 }
    );
    reveals.forEach((el) => {
      // Keep above-the-fold content and the hero visible immediately.
      if (el.getBoundingClientRect().top > window.innerHeight) {
        el.classList.add('is-pending');
        observer.observe(el);
      }
    });
  } else {
    reveals.forEach((el) => el.classList.add('visible'));
  }

  const top = document.querySelector('.back-top');
  window.addEventListener(
    'scroll',
    () => {
      if (top) top.classList.toggle('show', window.scrollY > 500);
    },
    { passive: true }
  );
  if (top) top.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  document.querySelectorAll('.filter-btn').forEach((btn) =>
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const f = btn.dataset.filter;
      document
        .querySelectorAll('.project-card[data-category]')
        .forEach((card) => (card.hidden = f !== 'all' && card.dataset.category !== f));
      trackEvent('project_filter_click', { filter_category: f });
    })
  );

  // Preselect service dropdown when linked with ?service= or ?topic=
  const serviceSelect = document.querySelector('#service');
  if (serviceSelect) {
    const param = new URLSearchParams(location.search).get('service') || new URLSearchParams(location.search).get('topic');
    if (param) {
      const serviceNames = {
        'website-development': 'Website development',
        'web-application-development': 'Web application development',
        'android-app-development': 'Android app development',
        'ecommerce-development': 'E-commerce website development',
        'custom-software-development': 'Custom software / Business management system',
        'business-automation': 'Business automation',
        '3D Design': '3D Design, CAD Drafting & Planning (AutoCAD / SolidWorks / Creo / CATIA)',
        'Internship': 'Student internship / college project enquiry'
      };
      const requested = serviceNames[param] || param;
      const match = Array.from(serviceSelect.options).find((opt) =>
        opt.value.toLowerCase().includes(requested.toLowerCase()) || opt.text.toLowerCase().includes(requested.toLowerCase())
      );
      if (match) serviceSelect.value = match.value;
    }
  }

  const form = document.querySelector('#enquiry-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const d = new FormData(form);
      const selectedService = String(d.get('service') || '');
      const isTraining = /training|internship|course|python|java|full stack|vibe/i.test(selectedService);
      const isCadService = !isTraining && /3d|cad|autocad|solidworks|creo|catia/i.test(selectedService);
      trackEvent('enquiry_submit', {
        service_category: selectedService,
        enquiry_group: isTraining
          ? 'student_training_internship'
          : isCadService
          ? 'cad_3d_design_services'
          : 'it_services',
      });
      const msg = [
        'Hello SurxTech, I would like to enquire about your services.',
        `Name: ${d.get('name')}`,
        `Phone: ${d.get('phone')}`,
        `Service: ${selectedService}`,
        `Message: ${d.get('message') || 'Please contact me.'}`,
      ].join('\n');
      window.open(`https://wa.me/919342553805?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
    });
  }

  document.querySelectorAll('a[href*="wa.me/"]').forEach((link) => {
    link.addEventListener('click', () => {
      const placement = link.classList.contains('whatsapp')
        ? 'floating_button'
        : link.closest('.site-footer')
        ? 'footer'
        : 'page_link';
      trackEvent('whatsapp_click', { placement });
    });
  });

  document.querySelectorAll('a[href^="tel:"]').forEach((link) => {
    link.addEventListener('click', () => {
      trackEvent('phone_click', { placement: link.closest('.site-footer') ? 'footer' : 'contact_page' });
    });
  });

  document.querySelectorAll('a[href^="mailto:"]').forEach((link) => {
    link.addEventListener('click', () => {
      trackEvent('email_click', { placement: link.closest('.site-footer') ? 'footer' : 'contact_page' });
    });
  });

  document.querySelectorAll('#year').forEach((el) => (el.textContent = new Date().getFullYear()));
});
