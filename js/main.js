document.addEventListener('DOMContentLoaded', () => {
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
      toggle.textContent = open ? '×' : '☰';
    });
    nav.querySelectorAll('a').forEach((a) =>
      a.addEventListener('click', () => {
        nav.classList.remove('open');
        document.body.classList.remove('menu-open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.textContent = '☰';
      })
    );
  }

  const rawSlug = location.pathname.split('/').pop() || 'index.html';
  const current = rawSlug.includes('.') ? rawSlug : `${rawSlug}.html`;
  document.querySelectorAll('.nav-links a').forEach((a) => {
    const href = a.getAttribute('href');
    if (href === current || (current === 'index.html' && href === './')) {
      a.classList.add('active');
    }
  });

  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('visible');
            observer.unobserve(e.target);
          }
        }),
      { threshold: 0.12 }
    );
    reveals.forEach((el) => observer.observe(el));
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
      const match = Array.from(serviceSelect.options).find((opt) =>
        opt.value.toLowerCase().includes(param.toLowerCase()) || opt.text.toLowerCase().includes(param.toLowerCase())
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
