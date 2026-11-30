import React, { useState } from 'react';

export default function DindigulLocalPage() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: 'Website Development',
    type: 'Business Client',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Hi SURXTECH! I am reaching out from your Dindigul IT page:
Name: ${formData.name}
Phone: ${formData.phone}
Email: ${formData.email}
Interest: ${formData.service} (${formData.type})
Requirements: ${formData.message}`;

    const waUrl = `https://wa.me/919342553805?text=${encodeURIComponent(text)}`;
    window.open(waUrl, '_blank');
    setSubmitted(true);
  };

  const faqs = [
    {
      q: 'Is SURXTECH located in Dindigul?',
      a: 'SURXTECH is headquartered on Main Road, Nilakottai within Dindigul District, Tamil Nadu (PIN: 624208). We actively serve businesses and students throughout Dindigul City, Nilakottai, Batlagundu, Palani, Oddanchatram, Kodaikanal, Madurai, Theni, and across Tamil Nadu through both on-site visits and digital consultations.'
    },
    {
      q: 'What IT services does SURXTECH provide for businesses in Dindigul?',
      a: 'We provide end-to-end technology solutions: custom business website development, full-stack web applications (SaaS/portals), mobile app development (Flutter for iOS & Android), custom business billing and ERP software, AI-powered WhatsApp automation chatbots, and UI/UX design.'
    },
    {
      q: 'Does SURXTECH offer college student internships and final-year project guidance?',
      a: 'Yes! We run an active software engineering internship and academic project guidance center for college students pursuing MCA, BCA, B.Sc Computer Science, BE, B.Tech, and M.Sc degrees. Students receive 100% original source code, IEEE-aligned project documentation, architecture diagrams, and one-on-one viva preparation.'
    },
    {
      q: 'How much does website or software development cost in Dindigul?',
      a: 'Standard business websites generally range from ₹8,000 to ₹25,000 depending on requirements. Custom software systems, e-commerce stores, and cross-platform mobile apps range between ₹25,000 and ₹75,000+. We provide fixed-price milestone billing with zero hidden costs.'
    },
    {
      q: 'How long does it take to deliver a custom software or web development project?',
      a: 'Business websites are typically launched within 7 to 14 business days. Custom cloud software, web applications, and mobile apps take approximately 3 to 6 weeks, with regular milestone demonstrations on live staging servers.'
    },
    {
      q: 'Will our business own 100% of the developed source code?',
      a: 'Yes, absolutely. Once final delivery is completed, 100% legal ownership of all source code, database architectures, graphics, and server deployment configurations transfers entirely to your business with zero licensing lock-in.'
    },
    {
      q: 'How do I start a project with SURXTECH?',
      a: 'You can connect directly with our engineering lead via WhatsApp at +91 93425 53805, email us at surxtech@gmail.com, or fill out the project inquiry form below. We provide an initial technical scope and transparent price estimate within 24 hours.'
    }
  ];

  const services = [
    {
      title: 'Website Development',
      badge: 'High Performance',
      icon: '🌐',
      desc: 'High-speed, conversion-focused websites engineered with React and Next.js. Mobile-first, SEO-optimized for Dindigul searches, and integrated with WhatsApp lead capture.',
      highlights: ['Responsive UI across all mobile devices', 'Built-in Google Local SEO architecture', 'Lightning-fast sub-second load times', 'SSL security and cloud CDN hosting']
    },
    {
      title: 'Web Application Development',
      badge: 'Scalable Cloud',
      icon: '⚡',
      desc: 'Custom cloud portals, multi-tenant SaaS platforms, customer dashboards, and database management systems built on Node.js, Python, and PostgreSQL.',
      highlights: ['Role-based access control (RBAC)', 'Real-time database sync', 'Automated email and SMS alerts', 'REST & GraphQL API integrations']
    },
    {
      title: 'Mobile App Development',
      badge: 'iOS & Android',
      icon: '📱',
      desc: 'Cross-platform mobile applications engineered using Flutter. Delivers native 60fps performance, biometric login, camera integration, and offline data sync.',
      highlights: ['Single codebase for Google Play & App Store', 'Push notifications & background sync', 'UPI & Indian payment gateway checkout', 'Offline local caching support']
    },
    {
      title: 'Custom Software Development',
      badge: 'Zero Licensing Lock-in',
      icon: '💻',
      desc: 'Tailor-made billing software, retail inventory management, clinic management systems, and enterprise ERP designed precisely around your business operational flow.',
      highlights: ['100% proprietary source code ownership', 'GST invoice generation & barcode scan', 'Automated daily sales WhatsApp summaries', 'Local and cloud hybrid database backups']
    },
    {
      title: 'AI Solutions & Business Automation',
      badge: 'Next-Gen AI',
      icon: '🤖',
      desc: '24/7 intelligent WhatsApp customer service bots, automated CRM lead assignment, invoice parsing, and business workflow automations that eliminate manual tasks.',
      highlights: ['Intelligent 24/7 WhatsApp customer chat', 'Automated quote generation & lead capture', 'Document parsing & OCR for invoices', 'Seamless CRM & Google Sheets sync']
    },
    {
      title: 'College Internships & Student Projects',
      badge: 'Academic Mentoring',
      icon: '🎓',
      desc: 'Hands-on practical software development internships and final-year academic project development for MCA, BCA, B.Sc CS, BE, and B.Tech students across Tamil Nadu.',
      highlights: ['Full working source code & database setup', 'IEEE-aligned project documentation & synopsis', 'System architecture & UML diagrams', 'Mock viva defense & interview coaching']
    }
  ];

  return (
    <div style={{
      minHeight: '100vh',
      background: '#05020c',
      color: '#f8fafc',
      fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
      lineHeight: 1.6,
      paddingBottom: '80px'
    }}>
      {/* Top Navigation Bar */}
      <header style={{
        position: 'sticky',
        top: 0,
        zIndex: 100,
        background: 'rgba(5, 2, 12, 0.85)',
        backdropFilter: 'blur(16px)',
        borderBottom: '1px solid rgba(124, 58, 237, 0.2)',
        padding: '16px 24px'
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '12px'
        }}>
          <a href="/" style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            textDecoration: 'none',
            color: '#ffffff'
          }}>
            <div style={{
              width: '36px',
              height: '36px',
              borderRadius: '10px',
              background: 'linear-gradient(135deg, #7c3aed, #a855f7)',
              display: 'grid',
              placeItems: 'center',
              fontWeight: 800,
              fontSize: '18px',
              boxShadow: '0 0 20px rgba(168, 85, 247, 0.5)'
            }}>
              S
            </div>
            <div>
              <span style={{ fontSize: '18px', fontWeight: 800, letterSpacing: '0.05em' }}>SURX<span style={{ color: '#c084fc' }}>TECH</span></span>
              <span style={{ display: 'block', fontSize: '10px', color: '#94a3b8', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Dindigul · Tamil Nadu</span>
            </div>
          </a>

          <nav style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            <a href="/" style={{ color: '#cbd5e1', textDecoration: 'none', fontSize: '14px', fontWeight: 500 }}>Home</a>
            <a href="#services" style={{ color: '#cbd5e1', textDecoration: 'none', fontSize: '14px', fontWeight: 500 }}>Services</a>
            <a href="#internships" style={{ color: '#cbd5e1', textDecoration: 'none', fontSize: '14px', fontWeight: 500 }}>Internships</a>
            <a href="#why-us" style={{ color: '#cbd5e1', textDecoration: 'none', fontSize: '14px', fontWeight: 500 }}>Why Us</a>
            <a href="#faq" style={{ color: '#cbd5e1', textDecoration: 'none', fontSize: '14px', fontWeight: 500 }}>FAQ</a>
            <a href="#contact" style={{
              background: 'linear-gradient(135deg, #7c3aed, #9333ea)',
              color: '#ffffff',
              padding: '8px 18px',
              borderRadius: '999px',
              textDecoration: 'none',
              fontSize: '13px',
              fontWeight: 600,
              boxShadow: '0 0 15px rgba(124, 58, 237, 0.5)'
            }}>
              Contact Us →
            </a>
          </nav>
        </div>
      </header>

      {/* Breadcrumb Navigation */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '16px 24px 0' }}>
        <nav aria-label="Breadcrumb" style={{ fontSize: '13px', color: '#94a3b8', display: 'flex', gap: '8px', alignItems: 'center' }}>
          <a href="/" style={{ color: '#94a3b8', textDecoration: 'none' }}>Home</a>
          <span>/</span>
          <span style={{ color: '#c084fc', fontWeight: 600 }}>IT Company in Dindigul</span>
        </nav>
      </div>

      {/* Hero Section */}
      <section style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '48px 24px 64px',
        textAlign: 'center'
      }}>
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          background: 'rgba(124, 58, 237, 0.25)',
          border: '1px solid rgba(192, 132, 252, 0.4)',
          borderRadius: '999px',
          padding: '6px 18px',
          fontSize: '13px',
          fontWeight: 600,
          color: '#e9d5ff',
          marginBottom: '24px',
          boxShadow: '0 0 25px rgba(124, 58, 237, 0.3)'
        }}>
          <span>📍</span> Premier Software &amp; IT Solutions Partner in Dindigul District
        </div>

        <h1 style={{
          fontSize: 'clamp(36px, 6vw, 62px)',
          fontWeight: 800,
          lineHeight: 1.15,
          color: '#ffffff',
          margin: '0 auto 20px',
          maxWidth: '960px',
          textShadow: '0 0 40px rgba(192, 132, 252, 0.6), 0 2px 20px rgba(0,0,0,0.8)'
        }}>
          SURXTECH – <span style={{
            background: 'linear-gradient(135deg, #ffffff 0%, #c084fc 50%, #9333ea 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>IT Company in Dindigul</span>, Tamil Nadu
        </h1>

        <p style={{
          fontSize: 'clamp(16px, 2.2vw, 20px)',
          color: '#cbd5e1',
          maxWidth: '820px',
          margin: '0 auto 32px',
          lineHeight: 1.7
        }}>
          Looking for a dependable, high-performance IT company in Dindigul? <strong>SURXTECH</strong> engineers modern websites, scalable cloud web applications, mobile apps, bespoke business software, and AI automation solutions for growing enterprises, local retail businesses, and college students across Dindigul District and Tamil Nadu.
        </p>

        {/* Location & Service Area Clarity Box */}
        <div style={{
          maxWidth: '840px',
          margin: '0 auto 36px',
          background: 'rgba(15, 23, 42, 0.75)',
          border: '1px solid rgba(124, 58, 237, 0.35)',
          borderRadius: '16px',
          padding: '20px 24px',
          textAlign: 'left',
          boxShadow: '0 10px 30px -10px rgba(0,0,0,0.7)'
        }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '14px' }}>
            <span style={{ fontSize: '24px', lineHeight: 1 }}>🏢</span>
            <div style={{ fontSize: '14px', color: '#e2e8f0', lineHeight: 1.65 }}>
              <strong style={{ color: '#c084fc' }}>Headquarters &amp; Service Coverage:</strong> SURXTECH is headquartered on <strong>Main Road, Nilakottai, Dindigul District, Tamil Nadu — 624208</strong>. We provide on-site technical consultations and full-scale engineering delivery across <strong>Dindigul City</strong>, <strong>Nilakottai</strong>, <strong>Batlagundu</strong>, <strong>Palani</strong>, <strong>Oddanchatram</strong>, <strong>Kodaikanal</strong>, <strong>Madurai</strong>, <strong>Theni</strong>, and throughout <strong>Tamil Nadu</strong>.
            </div>
          </div>
        </div>

        {/* Quick CTA Buttons */}
        <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <a
            href="https://wa.me/919342553805?text=Hi%20SURXTECH!%20I%20am%20looking%20for%20IT%20services%20in%20Dindigul"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              background: '#25d366',
              color: '#05020c',
              padding: '14px 28px',
              borderRadius: '999px',
              textDecoration: 'none',
              fontWeight: 700,
              fontSize: '15px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              boxShadow: '0 0 25px rgba(37, 211, 102, 0.4)'
            }}
          >
            <span>💬</span> WhatsApp Inquiry (+91 93425 53805)
          </a>

          <a
            href="#contact"
            style={{
              background: 'rgba(255, 255, 255, 0.1)',
              color: '#ffffff',
              border: '1px solid rgba(255, 255, 255, 0.25)',
              padding: '14px 28px',
              borderRadius: '999px',
              textDecoration: 'none',
              fontWeight: 600,
              fontSize: '15px',
              backdropFilter: 'blur(10px)'
            }}
          >
            Request Free Technical Quote ↓
          </a>
        </div>
      </section>

      {/* Section 1: About SURXTECH */}
      <section style={{ maxWidth: '1100px', margin: '0 auto', padding: '40px 24px' }}>
        <div style={{
          background: 'linear-gradient(145deg, rgba(30, 27, 75, 0.4), rgba(15, 23, 42, 0.6))',
          border: '1px solid rgba(124, 58, 237, 0.25)',
          borderRadius: '24px',
          padding: 'clamp(28px, 4vw, 48px)'
        }}>
          <div style={{ color: '#c084fc', fontSize: '13px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '10px' }}>
            Who We Are
          </div>
          <h2 style={{ fontSize: 'clamp(26px, 3.5vw, 38px)', fontWeight: 800, color: '#ffffff', margin: '0 0 20px' }}>
            Engineering Modern Digital Excellence for Dindigul &amp; Tamil Nadu
          </h2>
          <p style={{ color: '#cbd5e1', fontSize: '16px', lineHeight: 1.8, marginBottom: '18px' }}>
            Founded with a vision to bring cutting-edge software architecture and product-grade engineering to southern Tamil Nadu, <strong>SURXTECH</strong> operates as an independent IT startup headquartered in Nilakottai within Dindigul District. We specialize in transforming ambitious local businesses through custom web applications, e-commerce storefronts, mobile apps, and automated workflows.
          </p>
          <p style={{ color: '#cbd5e1', fontSize: '16px', lineHeight: 1.8, marginBottom: '24px' }}>
            Unlike traditional outsourcing agencies that rely on rigid templates or vulnerable plugins, SURXTECH engineers every platform using modern, production-ready tech stacks including <strong>React, Next.js, Node.js, Python, PostgreSQL, Flutter, and AWS</strong>. We ensure our clients receive 100% intellectual property ownership, zero vendor lock-in, and reliable local support right here in Dindigul District.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px', marginTop: '32px' }}>
            <div style={{ background: 'rgba(0,0,0,0.3)', padding: '20px', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.06)' }}>
              <div style={{ fontSize: '28px', fontWeight: 800, color: '#c084fc' }}>100%</div>
              <div style={{ fontSize: '13.5px', color: '#94a3b8', marginTop: '4px' }}>Source Code Ownership Handover</div>
            </div>
            <div style={{ background: 'rgba(0,0,0,0.3)', padding: '20px', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.06)' }}>
              <div style={{ fontSize: '28px', fontWeight: 800, color: '#c084fc' }}>0%</div>
              <div style={{ fontSize: '13.5px', color: '#94a3b8', marginTop: '4px' }}>Recurring Software Licensing Lock-in</div>
            </div>
            <div style={{ background: 'rgba(0,0,0,0.3)', padding: '20px', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.06)' }}>
              <div style={{ fontSize: '28px', fontWeight: 800, color: '#c084fc' }}>24/7</div>
              <div style={{ fontSize: '13.5px', color: '#94a3b8', marginTop: '4px' }}>Local Support &amp; Technical Warranty</div>
            </div>
            <div style={{ background: 'rgba(0,0,0,0.3)', padding: '20px', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.06)' }}>
              <div style={{ fontSize: '28px', fontWeight: 800, color: '#c084fc' }}>1-on-1</div>
              <div style={{ fontSize: '13.5px', color: '#94a3b8', marginTop: '4px' }}>Direct Senior Developer Consultation</div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2 to 7: Core IT Products & Services */}
      <section id="services" style={{ maxWidth: '1200px', margin: '0 auto', padding: '60px 24px' }}>
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <div style={{ color: '#c084fc', fontSize: '13px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '10px' }}>
            Comprehensive Solutions
          </div>
          <h2 style={{ fontSize: 'clamp(28px, 4vw, 44px)', fontWeight: 800, color: '#ffffff', margin: 0 }}>
            IT Products &amp; Technology Services in Dindigul
          </h2>
          <p style={{ color: '#94a3b8', fontSize: '16px', maxWidth: '640px', margin: '14px auto 0' }}>
            Full-lifecycle engineering tailored for businesses seeking reliable growth and college students preparing for technical careers.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
          gap: '24px'
        }}>
          {services.map((svc, i) => (
            <div key={i} style={{
              background: 'rgba(15, 23, 42, 0.65)',
              border: '1px solid rgba(124, 58, 237, 0.22)',
              borderRadius: '20px',
              padding: '30px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              transition: 'transform 0.2s ease, border-color 0.2s ease',
              boxShadow: '0 8px 30px rgba(0,0,0,0.4)'
            }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
                  <span style={{ fontSize: '32px' }}>{svc.icon}</span>
                  <span style={{
                    fontSize: '11px',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    color: '#c084fc',
                    background: 'rgba(124, 58, 237, 0.18)',
                    border: '1px solid rgba(192, 132, 252, 0.3)',
                    padding: '4px 10px',
                    borderRadius: '999px'
                  }}>
                    {svc.badge}
                  </span>
                </div>

                <h3 style={{ fontSize: '21px', fontWeight: 700, color: '#ffffff', margin: '0 0 12px' }}>
                  {svc.title}
                </h3>
                <p style={{ fontSize: '14px', color: '#cbd5e1', lineHeight: 1.65, marginBottom: '20px' }}>
                  {svc.desc}
                </p>

                <ul style={{ paddingLeft: '18px', margin: '0 0 24px', fontSize: '13px', color: '#94a3b8', lineHeight: 1.7 }}>
                  {svc.highlights.map((h, hi) => (
                    <li key={hi} style={{ marginBottom: '6px' }}>{h}</li>
                  ))}
                </ul>
              </div>

              <a
                href="#contact"
                onClick={() => setFormData(prev => ({ ...prev, service: svc.title }))}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  color: '#c084fc',
                  textDecoration: 'none',
                  fontSize: '13.5px',
                  fontWeight: 600
                }}
              >
                Inquire About {svc.title} →
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Section 8: College Student Internships and Academic Project Guidance */}
      <section id="internships" style={{ maxWidth: '1100px', margin: '0 auto', padding: '40px 24px 60px' }}>
        <div style={{
          background: 'linear-gradient(135deg, rgba(88, 28, 135, 0.25), rgba(15, 23, 42, 0.75))',
          border: '1px solid rgba(168, 85, 247, 0.35)',
          borderRadius: '24px',
          padding: 'clamp(28px, 4vw, 48px)',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <div style={{ color: '#c084fc', fontSize: '13px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '10px' }}>
            Academic Engineering Center
          </div>
          <h2 style={{ fontSize: 'clamp(26px, 3.5vw, 40px)', fontWeight: 800, color: '#ffffff', margin: '0 0 20px' }}>
            College Student Internships &amp; Final-Year Project Guidance in Dindigul
          </h2>
          <p style={{ color: '#cbd5e1', fontSize: '16px', lineHeight: 1.8, marginBottom: '18px' }}>
            SURXTECH is passionate about closing the gap between college curricula and real-world tech industry requirements. We provide high-impact, practical software engineering internships and academic project guidance for college students across Dindigul, Nilakottai, Madurai, Theni, and Tamil Nadu.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px', marginTop: '28px', marginBottom: '32px' }}>
            <div style={{ background: 'rgba(0,0,0,0.35)', padding: '20px', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.06)' }}>
              <h4 style={{ color: '#ffffff', fontSize: '16px', margin: '0 0 8px' }}>🎓 Eligible Degree Programs</h4>
              <p style={{ color: '#94a3b8', fontSize: '13.5px', margin: 0, lineHeight: 1.6 }}>
                MCA, BCA, B.Sc Computer Science, B.Sc IT, BE Computer Science, B.Tech IT, M.Sc Computer Science, and Diploma in Computer Engineering students.
              </p>
            </div>
            <div style={{ background: 'rgba(0,0,0,0.35)', padding: '20px', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.06)' }}>
              <h4 style={{ color: '#ffffff', fontSize: '16px', margin: '0 0 8px' }}>⚡ Modern Technology Domains</h4>
              <p style={{ color: '#94a3b8', fontSize: '13.5px', margin: 0, lineHeight: 1.6 }}>
                Artificial Intelligence &amp; Machine Learning (Python), Full-Stack MERN (React, Node, MongoDB), Next.js Cloud Apps, Flutter Mobile Apps, and Cloud DevOps.
              </p>
            </div>
            <div style={{ background: 'rgba(0,0,0,0.35)', padding: '20px', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.06)' }}>
              <h4 style={{ color: '#ffffff', fontSize: '16px', margin: '0 0 8px' }}>📄 Complete Deliverables</h4>
              <p style={{ color: '#94a3b8', fontSize: '13.5px', margin: 0, lineHeight: 1.6 }}>
                Verified source code with setup guide, IEEE-aligned project documentation, synopsis, system architecture diagrams, and 1-on-1 viva defense training.
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
            <a
              href="https://wa.me/919342553805?text=Hi%20SURXTECH!%20I%20am%20a%20college%20student%20in%20Dindigul%20inquiring%20about%20final%20year%20project%20guidance%20and%20internships"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                background: '#25d366',
                color: '#05020c',
                padding: '12px 24px',
                borderRadius: '999px',
                textDecoration: 'none',
                fontWeight: 700,
                fontSize: '14px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px'
              }}
            >
              <span>💬</span> Chat With Internship Coordinator (+91 93425 53805)
            </a>
            <a
              href="#contact"
              onClick={() => setFormData(prev => ({ ...prev, service: 'College Student Project Guidance', type: 'Student' }))}
              style={{
                background: 'rgba(255,255,255,0.1)',
                color: '#ffffff',
                border: '1px solid rgba(255,255,255,0.2)',
                padding: '12px 24px',
                borderRadius: '999px',
                textDecoration: 'none',
                fontWeight: 600,
                fontSize: '14px'
              }}
            >
              Apply for Project Guidance ↓
            </a>
          </div>
        </div>
      </section>

      {/* Section 9: Why Businesses in Dindigul Should Work with SURXTECH */}
      <section id="why-us" style={{ maxWidth: '1200px', margin: '0 auto', padding: '50px 24px' }}>
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <div style={{ color: '#c084fc', fontSize: '13px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '10px' }}>
            Competitive Advantage
          </div>
          <h2 style={{ fontSize: 'clamp(28px, 4vw, 42px)', fontWeight: 800, color: '#ffffff', margin: 0 }}>
            Why Choose SURXTECH as Your IT Partner in Dindigul?
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px' }}>
          <div style={{ background: 'rgba(15, 23, 42, 0.5)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '18px', padding: '28px' }}>
            <div style={{ fontSize: '28px', marginBottom: '14px' }}>📍</div>
            <h3 style={{ fontSize: '19px', fontWeight: 700, color: '#ffffff', marginBottom: '10px' }}>Local Regional Accountability</h3>
            <p style={{ fontSize: '14px', color: '#94a3b8', lineHeight: 1.7, margin: 0 }}>
              Based in Nilakottai within Dindigul District, we are accessible for face-to-face requirement discussions, on-site demonstrations, and ongoing post-launch technical support without the communication delays of offshore agencies.
            </p>
          </div>

          <div style={{ background: 'rgba(15, 23, 42, 0.5)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '18px', padding: '28px' }}>
            <div style={{ fontSize: '28px', marginBottom: '14px' }}>⚡</div>
            <h3 style={{ fontSize: '19px', fontWeight: 700, color: '#ffffff', marginBottom: '10px' }}>Modern Production Tech Stacks</h3>
            <p style={{ fontSize: '14px', color: '#94a3b8', lineHeight: 1.7, margin: 0 }}>
              We build using modern high-performance frameworks (React, Next.js, Node.js, Flutter, Python) rather than slow, bloated website builders. This guarantees superior Google Core Web Vitals, high SEO rankings, and maximum security.
            </p>
          </div>

          <div style={{ background: 'rgba(15, 23, 42, 0.5)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '18px', padding: '28px' }}>
            <div style={{ fontSize: '28px', marginBottom: '14px' }}>🔒</div>
            <h3 style={{ fontSize: '19px', fontWeight: 700, color: '#ffffff', marginBottom: '10px' }}>100% Intellectual Property Ownership</h3>
            <p style={{ fontSize: '14px', color: '#94a3b8', lineHeight: 1.7, margin: 0 }}>
              Upon final project handover, all source code, database architectures, graphics, and server credentials are transferred directly to you. No recurring proprietary software fees or licensing lock-in.
            </p>
          </div>

          <div style={{ background: 'rgba(15, 23, 42, 0.5)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '18px', padding: '28px' }}>
            <div style={{ fontSize: '28px', marginBottom: '14px' }}>💰</div>
            <h3 style={{ fontSize: '19px', fontWeight: 700, color: '#ffffff', marginBottom: '10px' }}>Transparent Milestone-Based Pricing</h3>
            <p style={{ fontSize: '14px', color: '#94a3b8', lineHeight: 1.7, margin: 0 }}>
              Zero surprise costs. Every contract comes with an itemized statement of work, milestone deliverables, and flexible staging schedules so you inspect progress before releasing payments.
            </p>
          </div>

          <div style={{ background: 'rgba(15, 23, 42, 0.5)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '18px', padding: '28px' }}>
            <div style={{ fontSize: '28px', marginBottom: '14px' }}>📈</div>
            <h3 style={{ fontSize: '19px', fontWeight: 700, color: '#ffffff', marginBottom: '10px' }}>Local SEO &amp; Google Maps Integrated</h3>
            <p style={{ fontSize: '14px', color: '#94a3b8', lineHeight: 1.7, margin: 0 }}>
              Every website we deliver includes Schema.org structured data, XML sitemaps, Google Search Console verification, and local SEO optimizations to ensure your business ranks prominently across Dindigul and Tamil Nadu.
            </p>
          </div>

          <div style={{ background: 'rgba(15, 23, 42, 0.5)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '18px', padding: '28px' }}>
            <div style={{ fontSize: '28px', marginBottom: '14px' }}>🤝</div>
            <h3 style={{ fontSize: '19px', fontWeight: 700, color: '#ffffff', marginBottom: '10px' }}>Direct Senior Developer Access</h3>
            <p style={{ fontSize: '14px', color: '#94a3b8', lineHeight: 1.7, margin: 0 }}>
              Speak directly with experienced software engineers who build your platform, eliminating the confusion and delays caused by non-technical account managers and sales middlemen.
            </p>
          </div>
        </div>
      </section>

      {/* Section 10: Frequently Asked Questions */}
      <section id="faq" style={{ maxWidth: '960px', margin: '0 auto', padding: '50px 24px' }}>
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <div style={{ color: '#c084fc', fontSize: '13px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '10px' }}>
            Got Questions?
          </div>
          <h2 style={{ fontSize: 'clamp(28px, 4vw, 42px)', fontWeight: 800, color: '#ffffff', margin: 0 }}>
            Frequently Asked Questions
          </h2>
          <p style={{ color: '#94a3b8', fontSize: '15px', marginTop: '10px' }}>
            Answers about our IT services, physical location, pricing, and college student programs.
          </p>
        </div>

        <div style={{ display: 'grid', gap: '14px' }}>
          {faqs.map((f, i) => (
            <div
              key={i}
              style={{
                background: 'rgba(15, 23, 42, 0.65)',
                border: activeFaq === i ? '1px solid #a855f7' : '1px solid rgba(255,255,255,0.08)',
                borderRadius: '16px',
                overflow: 'hidden',
                transition: 'border-color 0.2s'
              }}
            >
              <button
                type="button"
                onClick={() => setActiveFaq(activeFaq === i ? null : i)}
                style={{
                  width: '100%',
                  textAlign: 'left',
                  background: 'none',
                  border: 'none',
                  padding: '18px 22px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  color: '#ffffff',
                  fontSize: '16px',
                  fontWeight: 600,
                  cursor: 'pointer'
                }}
              >
                <span>{f.q}</span>
                <span style={{ color: '#c084fc', fontSize: '20px', marginLeft: '12px' }}>
                  {activeFaq === i ? '−' : '+'}
                </span>
              </button>

              {activeFaq === i && (
                <div style={{ padding: '0 22px 20px', color: '#cbd5e1', fontSize: '14.5px', lineHeight: 1.7, borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                  {f.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Section 11: Contact Form & NAP Information */}
      <section id="contact" style={{ maxWidth: '1100px', margin: '40px auto 0', padding: '0 24px' }}>
        <div style={{
          background: 'linear-gradient(145deg, rgba(30, 27, 75, 0.5), rgba(15, 23, 42, 0.8))',
          border: '1px solid rgba(124, 58, 237, 0.35)',
          borderRadius: '24px',
          padding: 'clamp(28px, 4vw, 48px)',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '40px'
        }}>
          {/* Left Column: Verified NAP & Contact */}
          <div>
            <div style={{ color: '#c084fc', fontSize: '13px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '10px' }}>
              Connect Directly
            </div>
            <h2 style={{ fontSize: 'clamp(26px, 3.5vw, 38px)', fontWeight: 800, color: '#ffffff', margin: '0 0 16px' }}>
              Let’s Build Your Digital Solution in Dindigul
            </h2>
            <p style={{ color: '#cbd5e1', fontSize: '15px', lineHeight: 1.7, marginBottom: '28px' }}>
              Have an idea for a business website, custom software, mobile app, or college final-year project? Speak directly with our engineering team today.
            </p>

            <div style={{ display: 'grid', gap: '18px', fontSize: '14px', color: '#e2e8f0' }}>
              <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                <span style={{ fontSize: '20px', color: '#c084fc' }}>📍</span>
                <div>
                  <strong style={{ display: 'block', color: '#ffffff' }}>Physical Headquarters:</strong>
                  <span>Main Road, Nilakottai, Dindigul District, Tamil Nadu — 624208, India</span>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '14px', alignItems: 'center' }}>
                <span style={{ fontSize: '20px', color: '#c084fc' }}>📞</span>
                <div>
                  <strong style={{ display: 'block', color: '#ffffff' }}>Direct Phone / WhatsApp:</strong>
                  <a href="tel:+919342553805" style={{ color: '#c084fc', textDecoration: 'none' }}>+91 93425 53805</a>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '14px', alignItems: 'center' }}>
                <span style={{ fontSize: '20px', color: '#c084fc' }}>✉️</span>
                <div>
                  <strong style={{ display: 'block', color: '#ffffff' }}>Email Address:</strong>
                  <a href="mailto:surxtech@gmail.com" style={{ color: '#c084fc', textDecoration: 'none' }}>surxtech@gmail.com</a>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '14px', alignItems: 'center' }}>
                <span style={{ fontSize: '20px', color: '#c084fc' }}>⏰</span>
                <div>
                  <strong style={{ display: 'block', color: '#ffffff' }}>Business Hours:</strong>
                  <span>Monday – Saturday: 9:00 AM – 7:00 PM IST</span>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '14px', alignItems: 'center' }}>
                <span style={{ fontSize: '20px', color: '#c084fc' }}>🌐</span>
                <div>
                  <strong style={{ display: 'block', color: '#ffffff' }}>Official Domain:</strong>
                  <span>surxtech.com</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Inquiry Form */}
          <div style={{
            background: 'rgba(5, 2, 12, 0.65)',
            border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: '20px',
            padding: '28px'
          }}>
            <h3 style={{ fontSize: '20px', fontWeight: 700, color: '#ffffff', margin: '0 0 16px' }}>
              Send Project Inquiry
            </h3>

            {submitted ? (
              <div style={{
                background: 'rgba(37, 211, 102, 0.15)',
                border: '1px solid #25d366',
                borderRadius: '14px',
                padding: '24px',
                textAlign: 'center'
              }}>
                <div style={{ fontSize: '32px', marginBottom: '8px' }}>✅</div>
                <h4 style={{ color: '#ffffff', margin: '0 0 8px' }}>Thank You for Reaching Out!</h4>
                <p style={{ color: '#cbd5e1', fontSize: '14px', margin: 0 }}>
                  Your inquiry has been routed to our WhatsApp desk. Our senior engineer will connect with you within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '14px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#94a3b8', marginBottom: '6px' }}>Your Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Ramesh Kumar"
                    value={formData.name}
                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                    style={{
                      width: '100%',
                      background: 'rgba(255,255,255,0.05)',
                      border: '1px solid rgba(255,255,255,0.15)',
                      borderRadius: '10px',
                      padding: '10px 14px',
                      color: '#ffffff',
                      fontSize: '14px'
                    }}
                  />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#94a3b8', marginBottom: '6px' }}>Phone / WhatsApp *</label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 98765 43210"
                      value={formData.phone}
                      onChange={e => setFormData({ ...formData, phone: e.target.value })}
                      style={{
                        width: '100%',
                        background: 'rgba(255,255,255,0.05)',
                        border: '1px solid rgba(255,255,255,0.15)',
                        borderRadius: '10px',
                        padding: '10px 14px',
                        color: '#ffffff',
                        fontSize: '14px'
                      }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#94a3b8', marginBottom: '6px' }}>Email Address</label>
                    <input
                      type="email"
                      placeholder="ramesh@example.com"
                      value={formData.email}
                      onChange={e => setFormData({ ...formData, email: e.target.value })}
                      style={{
                        width: '100%',
                        background: 'rgba(255,255,255,0.05)',
                        border: '1px solid rgba(255,255,255,0.15)',
                        borderRadius: '10px',
                        padding: '10px 14px',
                        color: '#ffffff',
                        fontSize: '14px'
                      }}
                    />
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#94a3b8', marginBottom: '6px' }}>Client Type</label>
                    <select
                      value={formData.type}
                      onChange={e => setFormData({ ...formData, type: e.target.value })}
                      style={{
                        width: '100%',
                        background: '#0f172a',
                        border: '1px solid rgba(255,255,255,0.15)',
                        borderRadius: '10px',
                        padding: '10px 14px',
                        color: '#ffffff',
                        fontSize: '13px'
                      }}
                    >
                      <option value="Business Client">Business / Company</option>
                      <option value="Startup">Startup / Entrepreneur</option>
                      <option value="Student">College Student</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#94a3b8', marginBottom: '6px' }}>Service Interested</label>
                    <select
                      value={formData.service}
                      onChange={e => setFormData({ ...formData, service: e.target.value })}
                      style={{
                        width: '100%',
                        background: '#0f172a',
                        border: '1px solid rgba(255,255,255,0.15)',
                        borderRadius: '10px',
                        padding: '10px 14px',
                        color: '#ffffff',
                        fontSize: '13px'
                      }}
                    >
                      <option value="Website Development">Website Development</option>
                      <option value="Web Application">Web Application</option>
                      <option value="Mobile App">Mobile App (Flutter)</option>
                      <option value="Custom Software">Custom Software / ERP</option>
                      <option value="AI Automation">AI &amp; WhatsApp Bot</option>
                      <option value="College Student Project Guidance">Student Project / Internship</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#94a3b8', marginBottom: '6px' }}>Project Overview / Requirements</label>
                  <textarea
                    rows={3}
                    placeholder="Tell us briefly about your business goals, project idea, or timeline..."
                    value={formData.message}
                    onChange={e => setFormData({ ...formData, message: e.target.value })}
                    style={{
                      width: '100%',
                      background: 'rgba(255,255,255,0.05)',
                      border: '1px solid rgba(255,255,255,0.15)',
                      borderRadius: '10px',
                      padding: '10px 14px',
                      color: '#ffffff',
                      fontSize: '14px',
                      resize: 'vertical'
                    }}
                  />
                </div>

                <button
                  type="submit"
                  style={{
                    background: 'linear-gradient(135deg, #7c3aed, #9333ea)',
                    color: '#ffffff',
                    border: 'none',
                    borderRadius: '10px',
                    padding: '12px 20px',
                    fontSize: '14px',
                    fontWeight: 700,
                    cursor: 'pointer',
                    boxShadow: '0 0 20px rgba(124, 58, 237, 0.4)',
                    marginTop: '6px'
                  }}
                >
                  Send Inquiry via WhatsApp →
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Footer & Canonical Link Back */}
      <footer style={{
        maxWidth: '1200px',
        margin: '60px auto 0',
        padding: '24px',
        borderTop: '1px solid rgba(255,255,255,0.08)',
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: '16px',
        fontSize: '13px',
        color: '#94a3b8'
      }}>
        <div>
          © {new Date().getFullYear()} <strong>SURXTECH</strong>. All Rights Reserved. Nilakottai, Dindigul District, Tamil Nadu — 624208.
        </div>
        <div style={{ display: 'flex', gap: '16px' }}>
          <a href="/" style={{ color: '#cbd5e1', textDecoration: 'none' }}>Home</a>
          <a href="/#service" style={{ color: '#cbd5e1', textDecoration: 'none' }}>Services</a>
          <a href="/#internship" style={{ color: '#cbd5e1', textDecoration: 'none' }}>Internships</a>
          <a href="/it-company-in-dindigul" style={{ color: '#c084fc', textDecoration: 'none', fontWeight: 600 }}>IT Company in Dindigul</a>
          <a href="mailto:surxtech@gmail.com" style={{ color: '#cbd5e1', textDecoration: 'none' }}>surxtech@gmail.com</a>
        </div>
      </footer>
    </div>
  );
}
