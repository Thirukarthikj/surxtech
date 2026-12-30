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

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const reveals = document.querySelectorAll('.reveal');

  // Stagger animation for hero/page-hero: eyebrow, heading, description, buttons, meta
  if (!reducedMotion) {
    const heroScope = document.querySelector('.hero-copy, .page-hero .container');
    if (heroScope) {
      const seq = heroScope.querySelectorAll('.eyebrow, h1, .page-title, p, .hero-actions, .hero-meta');
      seq.forEach((el, idx) => {
        el.classList.add('surx-stagger-item');
        el.style.transitionDelay = `${idx * 115}ms`;
      });
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          seq.forEach((el) => el.classList.add('is-shown'));
        });
      });
    }

    // Stagger grid cards when their parent section reveals
    document
      .querySelectorAll('.service-grid, .project-grid, .values-grid, .coverage-grid, .training-tracks')
      .forEach((grid) => {
        Array.from(grid.children).forEach((child, idx) => {
          if (!child.style.transitionDelay) {
            child.style.transitionDelay = `${(idx % 4) * 90}ms`;
          }
        });
      });
  }

  if ('IntersectionObserver' in window && !reducedMotion) {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.remove('is-pending');
            e.target.classList.add('visible');
            observer.unobserve(e.target);
          }
        }),
      { threshold: 0.1 }
    );
    reveals.forEach((el) => {
      if (el.getBoundingClientRect().top > window.innerHeight * 0.92) {
        el.classList.add('is-pending');
        observer.observe(el);
      } else {
        el.classList.add('visible');
      }
    });
  } else {
    reveals.forEach((el) => el.classList.add('visible'));
  }

  // Smooth background transition on scroll
  const bgStops = ['#ffffff', '#f8f5ff', '#f3f6fc', '#faf8ff'];
  const updateBodyBg = () => {
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    const idx = Math.min(bgStops.length - 1, Math.floor(progress * bgStops.length));
    document.body.style.backgroundColor = bgStops[idx];
  };
  if (!reducedMotion) {
    window.addEventListener('scroll', updateBodyBg, { passive: true });
    updateBodyBg();
  }

  // Three.js 3D background: floating geometry, glow sprites, glowing particles & scroll color transition
  const initThreeScene = () => {
    const THREE = window.THREE;
    if (!THREE || reducedMotion || document.getElementById('surx-three-bg')) return;

    const canvas = document.createElement('canvas');
    canvas.id = 'surx-three-bg';
    canvas.setAttribute('aria-hidden', 'true');
    document.body.prepend(canvas);

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(55, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.z = 16;

    // Create soft radial glow texture on 2D canvas
    const makeGlowTexture = (inner, outer) => {
      const c = document.createElement('canvas');
      c.width = 128;
      c.height = 128;
      const ctx = c.getContext('2d');
      const g = ctx.createRadialGradient(64, 64, 2, 64, 64, 64);
      g.addColorStop(0, inner);
      g.addColorStop(0.35, outer);
      g.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 128, 128);
      return new THREE.CanvasTexture(c);
    };

    const glowTex = makeGlowTexture('rgba(107,44,245,0.55)', 'rgba(168,85,247,0.16)');
    const particleTex = makeGlowTexture('rgba(107,44,245,0.9)', 'rgba(107,44,245,0.2)');

    // Pulsing glow orbs
    const orbs = [];
    const orbConfigs = [
      { pos: [-7, 4, -4], scale: 11, color: 0x8b5cf6, phase: 0 },
      { pos: [7.5, -3, -5], scale: 13, color: 0x6b2cf5, phase: 2.1 },
      { pos: [0, 0.5, -7], scale: 10, color: 0xc084fc, phase: 4.2 },
    ];
    orbConfigs.forEach((cfg) => {
      const mat = new THREE.SpriteMaterial({
        map: glowTex,
        color: cfg.color,
        transparent: true,
        opacity: 0.38,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const sprite = new THREE.Sprite(mat);
      sprite.position.set(...cfg.pos);
      sprite.scale.set(cfg.scale, cfg.scale, 1);
      scene.add(sprite);
      orbs.push({ sprite, basePos: cfg.pos, baseScale: cfg.scale, phase: cfg.phase });
    });

    // Floating 3D wireframe shapes (scale-in + float + rotation)
    const geometries = [
      new THREE.IcosahedronGeometry(1.7, 0),
      new THREE.OctahedronGeometry(1.3, 0),
      new THREE.TorusGeometry(1.2, 0.32, 12, 32),
      new THREE.IcosahedronGeometry(1.0, 0),
    ];
    const floaters = [];
    const shapePositions = [
      [-8.5, 4.2, -2],
      [8.2, 3.4, -3],
      [-6.8, -4.4, -1.5],
      [7.4, -4.6, -2.5],
    ];
    shapePositions.forEach((pos, i) => {
      const mat = new THREE.MeshBasicMaterial({
        color: i % 2 === 0 ? 0x6b2cf5 : 0x11203f,
        wireframe: true,
        transparent: true,
        opacity: 0.14,
      });
      const mesh = new THREE.Mesh(geometries[i], mat);
      mesh.position.set(...pos);
      mesh.scale.set(0.01, 0.01, 0.01);
      scene.add(mesh);
      floaters.push({
        mesh,
        baseY: pos[1],
        phase: i * 1.4,
        rotSpeed: 0.0028 + i * 0.0007,
        targetScale: 1,
      });
    });

    // Glowing floating particle field
    const count = 130;
    const positions = new Float32Array(count * 3);
    const phases = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 28;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 18;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10 - 2;
      phases[i] = Math.random() * Math.PI * 2;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const pMat = new THREE.PointsMaterial({
      size: 0.34,
      map: particleTex,
      color: 0x6b2cf5,
      transparent: true,
      opacity: 0.55,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    let mouseX = 0;
    let mouseY = 0;
    window.addEventListener(
      'mousemove',
      (e) => {
        mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
        mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
      },
      { passive: true }
    );

    window.addEventListener('resize', () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    });

    const colorA = new THREE.Color(0x6b2cf5);
    const colorB = new THREE.Color(0x9333ea);
    const colorC = new THREE.Color(0x2563eb);
    const clock = new THREE.Clock();

    const animate = () => {
      requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const scrollRatio = Math.min(1, Math.max(0, window.scrollY / maxScroll));

      // Background / palette transition with scroll
      const targetColor = scrollRatio < 0.5
        ? colorA.clone().lerp(colorB, scrollRatio * 2)
        : colorB.clone().lerp(colorC, (scrollRatio - 0.5) * 2);
      pMat.color.lerp(targetColor, 0.05);

      // Camera gentle parallax + scroll drift
      camera.position.x += (mouseX * 0.9 - camera.position.x) * 0.04;
      camera.position.y += (-mouseY * 0.6 - scrollRatio * 1.8 - camera.position.y) * 0.04;
      camera.lookAt(0, -scrollRatio * 1.2, 0);

      // Floating + scale-in + rotation for 3D shapes
      floaters.forEach((f) => {
        const s = f.mesh.scale.x + (f.targetScale - f.mesh.scale.x) * 0.06;
        f.mesh.scale.set(s, s, s);
        f.mesh.position.y = f.baseY + Math.sin(t * 0.9 + f.phase) * 0.45;
        f.mesh.rotation.x += f.rotSpeed;
        f.mesh.rotation.y += f.rotSpeed * 1.2;
      });

      // Glow orbs pulse
      orbs.forEach((o) => {
        const pulse = 1 + Math.sin(t * 1.3 + o.phase) * 0.14;
        o.sprite.scale.set(o.baseScale * pulse, o.baseScale * pulse, 1);
        o.sprite.position.y = o.basePos[1] + Math.cos(t * 0.7 + o.phase) * 0.5;
        o.sprite.material.opacity = 0.28 + (Math.sin(t * 1.5 + o.phase) * 0.5 + 0.5) * 0.18;
      });

      // Particle field gentle drift
      particles.rotation.y = t * 0.03 + mouseX * 0.08;
      particles.rotation.x = Math.sin(t * 0.2) * 0.05;

      renderer.render(scene, camera);
    };
    animate();
  };

  if (!reducedMotion) {
    if (window.THREE) {
      initThreeScene();
    } else {
      const threeScript = document.createElement('script');
      threeScript.src = 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.min.js';
      threeScript.async = true;
      threeScript.onload = initThreeScene;
      document.head.appendChild(threeScript);
    }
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
