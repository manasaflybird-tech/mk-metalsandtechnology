import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import {
  ArrowRight,
  CheckCircle2,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Wrench,
} from 'lucide-react'
import logo from './assets/mk/logo.png'
import heroImage from './assets/mk/hero.jpg'
import fischerChemicalImage from './assets/mk/fischer-chemical.jpg'
import fischerSteelImage from './assets/mk/fischer-steel.jpg'
import fischerSanitaryImage from './assets/mk/fischer-sanitary.jpg'
import fischerStandardImage from './assets/mk/fischer-standard.jpg'
import neoperlAeratorsImage from './assets/mk/neoperl-aerators.jpg'
import azudFiltersImage from './assets/mk/azud-filters.jpg'
import './App.css'

const productGroups = [
  {
    brand: 'Fischer',
    title: 'Chemical Fixing',
    image: fischerChemicalImage,
    items: [
      { name: 'Fischer Injection Mortar FIS EM Plus', price: '\u20B92,950.00' },
      { name: 'Fischer Injection Mortar FIS EM Plus (Large)', price: '\u20B93,900.00' },
      { name: 'Fischer Injection Mortar FIS V Plus', price: '\u20B91,250.00' },
      { name: 'Fischer Dispenser FIS AM', price: '\u20B93,700.00' },
      { name: 'Fischer Threaded Rod' },
      { name: 'Fischer Resin Capsule RM II' },
    ],
  },
  {
    brand: 'Fischer',
    title: 'Steel Fixings',
    image: fischerSteelImage,
    reverse: true,
    items: [
      { name: 'Bullet / Hammerset Anchor' },
      { name: 'Fischer Wedge Anchor' },
      { name: 'Fischer Bolt Anchor FBN II' },
      { name: 'Fischer Bolt Anchor FAZ II' },
    ],
  },
  {
    brand: 'Fischer',
    title: 'Sanitary Fixings',
    image: fischerSanitaryImage,
    items: [
      { name: 'Fischer Wall Hung / Wall Mounting Set', price: '\u20B9460.00' },
      { name: 'Fischer Sanitary Fixing S8 RD', price: '\u20B9165.00' },
      { name: 'Fischer Wash Basin Anchor' },
    ],
  },
  {
    brand: 'Fischer',
    title: 'Standard Fixings',
    image: fischerStandardImage,
    reverse: true,
    items: [
      { name: 'Fischer Universal Plug UX' },
      { name: 'Fischer Nylon S Plug' },
    ],
  },
  {
    brand: 'Neoperl',
    title: 'Water Saving Aerators',
    image: neoperlAeratorsImage,
    items: [
      { name: 'Neoperl Perlator HC PCA' },
      { name: 'Neoperl PCA Spray Aerator' },
    ],
  },
  {
    brand: 'Azud',
    title: 'Filters',
    image: azudFiltersImage,
    reverse: true,
    items: [{ name: 'Azud Water Storage Tank Filter', price: '\u20B9990.00' }],
  },
]

const serviceHighlights = [
  'Certified professional rebaring experts',
  'High-grade rebaring chemicals',
  'On-site inspection & consultation',
  'Quality assurance & warranty',
]

const brandPartners = ['Fischer', 'Neoperl', 'Azud', 'Viking', 'Franke']

function enquireHref(productName) {
  const message = `Hi, I'm interested in: ${productName}. Please share more details.`
  return `https://wa.me/919999999999?text=${encodeURIComponent(message)}`
}

function SiteNav() {
  return (
    <nav className="site-nav">
      <div className="container nav-inner">
        <a href="#" className="logo-link" aria-label="MK Metals & Technology home">
          <img src={logo} alt="MK Metals & Technology" className="logo-image" />
        </a>

        <div className="nav-links" aria-label="Primary">
          <a href="#">Home</a>
          <a href="#products">Products</a>
          <a href="#services">Services</a>
          <a href="#contact">Contact</a>
        </div>

        <button type="button" className="nav-toggle" aria-label="Open menu">
          <Menu size={24} />
        </button>
      </div>
    </nav>
  )
}

function HeroSection() {
  return (
    <section className="hero-section">
      <img
        src={heroImage}
        alt="Industrial metal construction and plumbing infrastructure"
        className="hero-background"
      />
      <div className="hero-overlay hero-overlay--dark" />
      <div className="hero-overlay hero-overlay--gradient" />

      <div className="container hero-content">
        <div className="hero-copy">
          <span className="hero-badge">Premium Construction & Plumbing Solutions</span>
          <h1 className="hero-title">
            Building with
            <span>Precision &amp; Quality</span>
          </h1>
          <p className="hero-text">
            Trusted supplier of high-end construction and plumbing products from
            world-class brands &mdash; Fischer, Neoperl, Azud, Viking &amp; Franke.
          </p>

          <div className="hero-actions">
            <a href="#products" className="button button--primary">
              Explore Products <ArrowRight size={20} />
            </a>
            <a href="#contact" className="button button--outline">
              <Phone size={20} />
              Contact Us
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

function PartnersSection() {
  return (
    <section className="partners-section">
      <div className="container">
        <p className="partners-label">Trusted Global Partners</p>
        <div className="partners-grid">
          {brandPartners.map((partner) => (
            <span key={partner}>{partner}</span>
          ))}
        </div>
      </div>
    </section>
  )
}

function ProductGroup({ brand, title, image, items, reverse = false }) {
  return (
    <div className={`product-group${reverse ? ' product-group--reverse' : ''}`}>
      <div className="product-media">
        <div className="product-media-card">
          <img src={image} alt={`${brand} ${title}`} className="product-image" loading="lazy" />
          <div className="product-media-copy">
            <p>{brand}</p>
            <h3>{title}</h3>
          </div>
        </div>
      </div>

      <div className="product-cards">
        {items.map((item) => (
          <article key={item.name} className="product-card">
            <div>
              <p className="product-name">{item.name}</p>
              {item.price ? <p className="product-price">{item.price}</p> : null}
            </div>

            <div className="product-card-action">
              <a href={enquireHref(item.name)} target="_blank" rel="noopener noreferrer">
                <MessageCircle size={16} />
                Enquire
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}

function ProductsSection() {
  return (
    <section id="products" className="section section--white">
      <div className="container">
        <div className="section-heading">
          <span className="section-kicker">Our Catalog</span>
          <h2 className="section-title">Product Range</h2>
          <p className="section-lead">
            Premium products from globally trusted brands. Tap &quot;Enquire&quot; on
            any product to get pricing and availability via WhatsApp.
          </p>
        </div>

        <div className="products-layout">
          {productGroups.map((group) => (
            <ProductGroup key={`${group.brand}-${group.title}`} {...group} />
          ))}
        </div>
      </div>
    </section>
  )
}

function ServicesSection() {
  return (
    <section id="services" className="section section--muted">
      <div className="container services-grid">
        <div>
          <span className="section-kicker">Expert Services</span>
          <h2 className="section-title">Professional Rebaring Services</h2>
          <p className="services-copy">
            Our certified team delivers expert rebaring services with
            industry-leading chemicals and techniques, ensuring structural
            integrity for every project.
          </p>

          <ul className="service-list">
            {serviceHighlights.map((item) => (
              <li key={item}>
                <CheckCircle2 size={20} />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="services-visual-wrap">
          <div className="services-visual services-visual--steel" />
          <div className="services-visual services-visual--accent" />
          <div className="services-visual services-visual--card">
            <Wrench size={96} strokeWidth={1.2} />
          </div>
        </div>
      </div>
    </section>
  )
}

function ContactSection() {
  return (
    <section id="contact" className="section section--white">
      <div className="container">
        <div className="section-heading section-heading--wide">
          <span className="section-kicker">Get In Touch</span>
          <h2 className="section-title">Ready to Build Together?</h2>
          <p className="section-lead">
            Contact us for product inquiries, quotes, or professional rebaring
            services.
          </p>
        </div>

        <div className="contact-grid">
          <article className="contact-card">
            <Phone size={32} />
            <p>Call Us</p>
            <a href="tel:+918125139139">+91 81251 39139</a>
          </article>

          <article className="contact-card">
            <Mail size={32} />
            <p>Email</p>
            <span>info@mkmetals.com</span>
          </article>

          <article className="contact-card contact-card--address">
            <MapPin size={32} />
            <p>Visit Us</p>
            <span>
              Shop No. 3, TSK Chambers, Opp. Ranigunj Bus Depot, M.G. Road,
              Rani Gunj, Secunderabad, Hyderabad, Telangana 500003, India
            </span>
          </article>
        </div>
      </div>
    </section>
  )
}

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <p className="footer-brand">
            MK <span>Metals &amp; Technology</span>
          </p>

          <p className="footer-row">
            <MapPin size={16} />
            <span>
              Shop No. 3, TSK Chambers, Opp. Ranigunj Bus Depot, M.G. Road,
              Rani Gunj, Secunderabad, Hyderabad, Telangana 500003, India
            </span>
          </p>

          <p className="footer-row">
            <Phone size={16} />
            <a href="tel:+918125139139">+91 81251 39139</a>
          </p>
        </div>

        <p className="footer-copy">
          &copy; {new Date().getFullYear()} MK Metals &amp; Technology. All rights
          reserved.
        </p>
      </div>
    </footer>
  )
}

function WhatsAppFloat() {
  return (
    <a
      href="https://wa.me/918125139139?text=Hi%2C%20I%27d%20like%20to%20know%20more%20about%20your%20products%20and%20services."
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-float"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle size={28} />
    </a>
  )
}

function HomePage() {
  return (
    <div className="site-shell">
      <SiteNav />
      <HeroSection />
      <PartnersSection />
      <ProductsSection />
      <ServicesSection />
      <ContactSection />
      <SiteFooter />
      <WhatsAppFloat />
    </div>
  )
}

function NotFoundPage() {
  const location = useLocation()

  useEffect(() => {
    console.error('404 Error: User attempted to access non-existent route:', location.pathname)
  }, [location.pathname])

  return (
    <div className="not-found-page">
      <div className="not-found-card">
        <h1>404</h1>
        <p>Oops! Page not found</p>
        <a href="/">Return to Home</a>
      </div>
    </div>
  )
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}

export default App
