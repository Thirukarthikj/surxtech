import React from 'react'
import FuelplateRecipesTemplate from './components/ui/fuelplate-recipes-template'
import DindigulLocalPage from './components/DindigulLocalPage'

export default function App() {
  const isDindigul = typeof window !== 'undefined' && (
    window.location.pathname === '/it-company-in-dindigul' ||
    window.location.pathname === '/it-company-in-dindigul/' ||
    window.location.pathname.endsWith('/it-company-in-dindigul.html') ||
    window.location.hash === '#/it-company-in-dindigul'
  );

  if (isDindigul) {
    return <DindigulLocalPage />;
  }

  return (
    <div style={{ position: 'relative', width: '100%', minHeight: '100vh' }}>
      {/* Permanent Crystal Clear Cosmic Background Styling */}
      <style>{`
        .fpt-hero-frame {
          background: #05020c !important;
        }
        .fpt-hero-frame::after {
          display: none !important;
        }
        .fpt-hero-img .fpt-pic img {
          filter: contrast(1.08) brightness(1.02) !important;
          image-rendering: -webkit-optimize-contrast !important;
          object-fit: cover !important;
        }
        .fpt-hero {
          display: flex !important;
          align-items: center !important;
          justify-content: center !important;
        }
        .fpt-hero-copy {
          color: #ffffff !important;
          align-self: center !important;
          justify-self: center !important;
          text-align: center !important;
          margin: auto !important;
          padding: clamp(80px, 14vh, 130px) 20px clamp(40px, 8vh, 80px) !important;
          max-width: 960px !important;
          width: 100% !important;
        }
        .fpt-hero h1 {
          color: #ffffff !important;
          text-align: center !important;
          width: 100% !important;
          margin: 0 auto !important;
          text-shadow: 0 0 35px #ffffff, 0 0 70px rgba(168, 85, 247, 0.9), 0 4px 24px rgba(0, 0, 0, 0.95) !important;
        }
        .fpt-hero h1 .fpt-wi {
          color: #ffffff !important;
          text-shadow: 0 0 30px #ffffff, 0 0 60px rgba(192, 132, 252, 0.95), 0 4px 20px rgba(0, 0, 0, 0.95) !important;
        }
        .fpt-hero p {
          color: #ffffff !important;
          opacity: 1 !important;
          text-align: center !important;
          margin: 0 auto !important;
          max-width: 58ch !important;
          text-shadow: 0 0 20px rgba(255, 255, 255, 0.4), 0 2px 14px rgba(0, 0, 0, 0.9) !important;
        }
        .fpt-hero-badge {
          margin: 0 auto 6px auto !important;
          text-align: center !important;
          color: #ffffff !important;
          background: rgba(124, 58, 237, 0.45) !important;
          border: 1px solid rgba(216, 180, 254, 0.8) !important;
          box-shadow: 0 0 30px rgba(168, 85, 247, 0.6) !important;
        }
        .fpt-hero-copy .fpt-btn {
          margin: 6px auto 0 auto !important;
          background: rgba(255, 255, 255, 0.95) !important;
          color: #0f172a !important;
          box-shadow: 0 8px 24px -6px rgba(124, 58, 237, 0.5) !important;
          border: 1px solid rgba(255, 255, 255, 0.8) !important;
          font-weight: 600 !important;
        }
        @media (max-width: 1100px) {
          .fpt-plate {
            display: none !important;
          }
        }
        .fpt-hero-copy .fpt-btn:hover {
          background: #ffffff !important;
          transform: translateY(-2px) scale(1.02) !important;
        }
        .fpt-plate {
          background: rgba(15, 23, 42, 0.78) !important;
          color: #ffffff !important;
          border: 1px solid rgba(255, 255, 255, 0.15) !important;
          box-shadow: 0 20px 50px -20px rgba(0, 0, 0, 0.8), 0 0 30px rgba(139, 92, 246, 0.25) !important;
        }
        .fpt-plate b {
          color: #ffffff !important;
        }
        .fpt-plate small {
          color: #94a3b8 !important;
        }
        .fpt-plate-bars {
          color: #94a3b8 !important;
        }
      `}</style>

      <FuelplateRecipesTemplate
        key="fuelplate"
        brand="SURXTECH"
        tagline="Creative Design. Powerful Code. Smart Apps."
        palette={{ accent: "#7c3aed", soft: "#ede9fe", ink: "#0f172a" }}
        nav={[
          { label: "About", href: "#about" },
          { label: "Service", href: "#service" },
          { label: "Project", href: "#project" },
          { label: "Internship", href: "#internship" },
          { label: "FAQ", href: "#faq" },
          { label: "Contact", href: "#contact" },
        ]}
        hero={{
          eyebrow: "✦ SURXTECH · Technology & Software Development Company",
          title: "SURXTECH\nCreative Design. Powerful Code.",
          text: "We engineer modern digital solutions, enterprise software, and smart mobile apps for businesses, entrepreneurs, and students.",
          cta: "Start Your Project →",
          image: {
            src: "/hero.jpg?v=3",
            alt: "Cosmic glowing purple accretion disk and event horizon",
            tone: "#0f051d",
            focus: "50% 50%",
          },
        }}
        showcase={{
          title: "Innovative IT Services\nEngineered to Scale.",
          text: "From responsive web development to mobile apps and enterprise SaaS, discover the complete digital solutions we deliver.",
        }}
        footer={{
          columns: [
            { title: "Services", links: [{ label: "Web Development" }, { label: "Mobile Apps" }, { label: "Cloud & DevOps" }, { label: "UI/UX Design" }, { label: "Cybersecurity" }, { label: "Custom Software" }] },
            { title: "Platforms", links: [{ label: "Web & SaaS" }, { label: "iOS & Android" }, { label: "AWS & Docker" }, { label: "AI & Machine Learning" }] },
            {
              title: "Contact", links: [
                { label: "+91 93425 53805", href: "tel:9342553805" },
                { label: "surxtech@gmail.com", href: "mailto:surxtech@gmail.com" },
                { label: "Nilakottai, Dindigul", href: "#contact" },
              ]
            },
            { title: "Company", links: [{ label: "About Us" }, { label: "IT Company in Dindigul", href: "/it-company-in-dindigul" }, { label: "Privacy Policy" }, { label: "Terms of Service" }] },
          ],
          social: [{ label: "LinkedIn" }, { label: "GitHub" }, { label: "Twitter / X" }],
          note: "surxtech · Nilakottai, Dindigul · Call: +91 93425 53805 · surxtech@gmail.com",
        }}
      />
    </div>
  )
}
