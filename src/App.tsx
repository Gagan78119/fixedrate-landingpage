import { motion } from 'framer-motion'
import Hero from './components/Hero'
import logo from './assets/FIXED RATE LOGO.png'
import './App.css'

const WHATSAPP_URL = 'https://wa.me/917901394765'

function WhatsAppIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="icon-arrow">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.52.149-.174.198-.298.297-.497.1-.198.05-.371-.025-.52-.074-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
    </svg>
  )
}

// type Service = {
//   title: string
//   description: string
//   label: string
//   accent: string
//   image: string
//   deliverables: string[]
// }

// const navigation = [
//   { label: 'Home', href: '#top' },
//   { label: 'Services', href: '#services' },
//   { label: 'Portfolio', href: '#work' },
//   { label: 'Pricing', href: '#pricing' },
//   { label: 'Contact', href: '#contact' },
// ]

// const featuredWorks = [
//   { title: 'Sparkling launch film', type: 'Product campaign', tag: 'Cinematic', image: demoImage1 },
//   { title: 'Creator-first social series', type: 'Social content', tag: 'Organic', image: demoImage2 },
//   { title: 'Street-level product story', type: 'Brand introduction', tag: 'Performance', image: demoImage3 },
// ]

// const services: Service[] = [
//   {
//     title: 'AI Cinematic Advertising',
//     description: 'Premium AI-generated advertisements that turn your product, service, or story into a cinematic experience.',
//     label: '01',
//     accent: 'Gold',
//     image: aiads,
//     deliverables: ['Concept & script direction', 'Cinematic ad production', 'Launch-ready cutdowns'],
//   },
//   {
//     title: 'Digital Marketing',
//     description: 'Growth-focused campaigns designed to connect creative decisions with commercial momentum.',
//     label: '02',
//     accent: 'Copper',
//     image: digitalMarketing,
//     deliverables: ['Paid campaign strategy', 'Conversion-led creative', 'Reporting & iteration'],
//   },
//   {
//     title: 'Social Media Management',
//     description: 'Professional social content that gives your brand a consistent, confident presence everywhere it matters.',
//     label: '03',
//     accent: 'Olive',
//     image: socialMedia,
//     deliverables: ['Content direction', 'Reels & short-form edits', 'Platform-ready publishing'],
//   },
// ]

export default function App() {
  // const year = useMemo(() => new Date().getFullYear(), [])

  return (
    <div className="site-shell">
      <motion.div
        className="page-load-overlay"
        initial={{ opacity: 1 }}
        animate={{ opacity: 0 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      />

      <header className="site-header">
        <a href="#top" className="brand-mark" aria-label="FIXEDRATE home">
          <img src={logo} alt="FIXEDRATE" className="brand-mark__logo" />
        </a>

        {/* <nav className="site-nav" aria-label="Primary navigation">
          {navigation.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav> */}

        <div className="header-actions">
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full bg-accent hover:bg-accent-dark px-4 py-2.5 font-display text-[0.6875rem] font-semibold uppercase tracking-[0.08em] text-white transition-colors duration-150 active:scale-[0.98]">
            <span>WhatsApp Us</span>
            <WhatsAppIcon size={16} />
          </a>
        </div>
      </header>

      <main id="top">
        <Hero />
      </main>

{/*
        <section id="work" className="works-section">
          <div className="works-section__inner">
            <div className="works-heading">
              <span>Selected work</span>
              <h2>Creative made to move<br /><em>business forward.</em></h2>
              <p>Three ways FIXEDRATE turns an idea into audience attention, brand trust, and measurable momentum.</p>
            </div>
            <div className="works-stage">
              {featuredWorks.map((work, index) => (
                <motion.article key={work.title} className={`work-panel work-panel--${index + 1}`} initial={{ opacity: 0, y: 42 }} whileInView={{ opacity: 1, y: 0 }} whileHover={{ y: -18, scale: 1.025 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.65, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}>
                  <img src={work.image} alt={work.title} />
                  <div className="work-panel__shade" />
                  <div className="work-panel__top"><span>FIXEDRATE</span><span>{work.type}</span></div>
                  <div className="work-panel__copy"><span>{work.tag}</span><h3>{work.title}</h3><ArrowUpRight size={19} /></div>
                  <span className="work-panel__tag">{work.tag}</span>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section id="services" className="services-section">
          <div className="services-section__intro">
            <span className="section-label">What we do</span>
            <h2>Creative systems built<br />for attention and action.</h2>
            <p>Every FIXEDRATE service is designed to make the brand clearer, the content stronger, and the next move easier to see.</p>
          </div>
          <div className="services-stories">
            {services.map((service, index) => (
              <motion.article
                key={service.title}
                className={`service-story service-story--${service.accent.toLowerCase()} ${index % 2 ? 'service-story--reverse' : ''}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.7, delay: index * 0.06 }}
              >
                <div className="service-story__visual">
                  <img src={service.image} alt="" />
                  <span className="service-story__number">{service.label}</span>
                  <span className="service-story__visual-label">FIXEDRATE / {service.accent}</span>
                </div>
                <div className="service-story__content">
                  <span className="service-story__eyebrow">{service.accent} service</span>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <ul>
                    {service.deliverables.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                  <a href="#contact" className="service-story__link">Explore this service <ArrowUpRight size={17} /></a>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <PricingSection />

      <footer id="contact" className="premium-footer">
        <div className="premium-footer__container">
          // Gradient glows
          <div className="premium-footer__glow premium-footer__glow--gold" />
          <div className="premium-footer__glow premium-footer__glow--copper" />
          <div className="premium-footer__glow premium-footer__glow--olive" />

          // Top CTA Section
          <div className="premium-footer__top">
            <div className="premium-footer__cta">
              <h2 className="premium-footer__heading">Let's Build<br />Your Brand</h2>
              <p className="premium-footer__subtext">Premium cinematic advertising and creative systems designed to make ambitious brands impossible to ignore.</p>
              <a href="mailto:fixedratevision@gmail.com" className="premium-footer__button">
                <span>Start Your Project</span>
                <ArrowUpRight size={16} />
              </a>
            </div>

            // Navigation Columns
            <div className="premium-footer__nav">
              <div className="premium-footer__nav-col">
                <span className="premium-footer__nav-title">Services</span>
                <a href="#services">AI Cinematic Ads</a>
                <a href="#services">Digital Marketing</a>
                <a href="#services">Social Media</a>
              </div>
              <div className="premium-footer__nav-col">
                <span className="premium-footer__nav-title">Company</span>
                <a href="#work">Portfolio</a>
                <a href="#pricing">Pricing</a>
                <a href="#contact">Contact</a>
              </div>
              <div className="premium-footer__nav-col">
                <span className="premium-footer__nav-title">Connect</span>
                <a href="mailto:fixedratevision@gmail.com">fixedratevision@gmail.com</a>
                <a href="https://www.instagram.com/fixedrate__?igsh=MWQ2bTRlcXlsdGNsZw==">Instagram</a>
                <a href="#top" target="_blank" rel="noopener noreferrer">LinkedIn</a>
                <a href="https://wa.me/9390311808" target="_blank" rel="noopener noreferrer">WhatsApp</a>
              </div>
            </div>
          </div>

          // Bottom bar
          <div className="premium-footer__bottom">
            <span className="premium-footer__copy">© {year} FIXEDRATE. All rights reserved.</span>
            <div className="premium-footer__socials">
              <a href="https://www.instagram.com/fixedrate__?igsh=MWQ2bTRlcXlsdGNsZw==" aria-label="Instagram" className="premium-footer__social-icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="5"/><circle cx="17.5" cy="6.5" r="1.2"/></svg>
              </a>
              <a href="#top" aria-label="LinkedIn" className="premium-footer__social-icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
              </a>
              <a href="mailto:fixedratevision@gmail.com" aria-label="Email" className="premium-footer__social-icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
              </a>
            </div>
            <span className="premium-footer__tagline">Designed for ambitious brands</span>
          </div>
        </div>
      </footer>
*/}
    </div>
  )
}
