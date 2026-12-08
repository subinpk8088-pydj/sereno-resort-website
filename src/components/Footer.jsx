
import { motion } from 'framer-motion'
import './Footer.css'

const scrollTo = (id) => {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}

const socials = [
  {
    name: 'Instagram',
    href: 'https://instagram.com/',
    icon: <svg viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>
  },
  {
    name: 'Facebook',
    href: 'https://facebook.com/',
    icon: <svg viewBox="0 0 24 24"><path d="M14 8h3V4h-3a5 5 0 0 0-5 5v3H6v4h3v6h4v-6h3l1-4h-4V9a1 1 0 0 1 1-1z"/></svg>
  },
  {
    name: 'Twitter',
    href: 'https://x.com/',
    icon: <svg viewBox="0 0 24 24"><path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3L12 14.6 5.5 22H2.3l7.3-8.4L1.8 2h6.5l4.5 6.7L18.9 2zm-1.1 18h1.7L7.2 3.9H5.4L17.8 20z"/></svg>
  },
  {
    name: 'YouTube',
    href: 'https://youtube.com/',
    icon: <svg viewBox="0 0 24 24"><rect x="2" y="5" width="20" height="14" rx="4"/><path d="m10 9 5 3-5 3z" fill="currentColor" stroke="none"/></svg>
  }
]

const footerLinks = [
  {
    title: 'Discover',
    links: [
      { label: 'Villas & Suites', id: 'rooms' },
      { label: 'Amenities', id: 'amenities' },
      { label: 'Experiences', id: 'experience' },
      { label: 'Guest Stories', id: 'reviews' }
    ]
  },
  {
    title: 'Our Story',
    links: [
      { label: 'About Sereno', href: '#about' },
      { label: 'Sustainability', href: '#sustainability' },
      { label: 'Careers', href: '#careers' },
      { label: 'Press & Media', href: '#press' }
    ]
  }
]

export default function Footer() {
  return (
    <footer className="sereno-footer">

      <div className="footer-main">

        <div className="footer-brand">
          <span className="footer-eyebrow">A DESERT SANCTUARY</span>

          <h2 className="footer-logo">SERENO<span>.</span></h2>

          <p className="footer-description">
            An intimate desert escape in the golden heart of Jaisalmer.
            Discover a slower rhythm, thoughtful hospitality and
            the quiet beauty of Rajasthan.
          </p>

          <div className="footer-socials">
            {socials.map((social, index) => (
              <motion.a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                whileHover={{ y: -5, scale: 1.08 }}
                whileTap={{ scale: 0.92 }}
              >
                {social.icon}
              </motion.a>
            ))}
          </div>
        </div>

        {footerLinks.map((group) => (
          <div className="footer-col" key={group.title}>
            <h4>{group.title}</h4>
            <ul>
              {group.links.map((link) => (
                <li key={link.label}>
                  {link.id ? (
                    <button onClick={() => scrollTo(link.id)}>
                      {link.label}
                    </button>
                  ) : (
                    <a href={link.href}>{link.label}</a>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div className="footer-col footer-contact">
          <h4>Find Us</h4>

          <p className="footer-location">
            Sam Road,<br />
            Jaisalmer, Rajasthan<br />
            India — 345001
          </p>

          <a href="tel:+919847088100" className="footer-contact-link">
            +91 98470 88100
          </a>

          <a href="mailto:stay@sereno.in" className="footer-contact-link">
            stay@sereno.in
          </a>

          <a
            href="https://maps.google.com/?q=Sam+Road+Jaisalmer"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-directions"
          >
            GET DIRECTIONS ↗
          </a>
        </div>

      </div>

      <div className="footer-quote">
        <span>THE ART OF SLOW LIVING</span>
        <p>Find your moment of stillness.</p>
      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} SERENO RESORT. ALL RIGHTS RESERVED.
        </p>

        <p className="footer-credit">
          Crafted with intention by <strong>VertexFlow Digital Solutions</strong>
        </p>

        <a href="#" onClick={(e) => {
          e.preventDefault()
          window.scrollTo({ top: 0, behavior: 'smooth' })
        }}>
          BACK TO TOP ↑
        </a>
      </div>

    </footer>
  )
}
