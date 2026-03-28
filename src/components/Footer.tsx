import { motion } from 'framer-motion'
import { Mail, MapPin, Phone, ArrowUpRight } from 'lucide-react'
import ScrollReveal from './ScrollReveal'

/** Iconos SVG personalizados para redes sociales */
const InstagramIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
  </svg>
)
const TwitterIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 4l11.733 16h4.267l-11.733 -16z"/><path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772"/>
  </svg>
)
const FacebookIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
  </svg>
)
const YoutubeIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19.1c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.43z"/><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/>
  </svg>
)

/**
 * Footer — Pie de página completo:
 * - Newsletter signup visual (sin formulario funcional)
 * - Links organizados en columnas
 * - Redes sociales
 * - Info de contacto
 * - Copyright elegante
 */

const footerLinks = {
  shop: [
    { label: 'New Arrivals', href: '#' },
    { label: 'Best Sellers', href: '#' },
    { label: 'Running', href: '#' },
    { label: 'Formal', href: '#' },
    { label: 'Casual', href: '#' },
    { label: 'Outdoor', href: '#' },
  ],
  company: [
    { label: 'About Us', href: '#story' },
    { label: 'Sustainability', href: '#' },
    { label: 'Careers', href: '#' },
    { label: 'Press', href: '#' },
    { label: 'Journal', href: '#journal' },
  ],
  support: [
    { label: 'Contact Us', href: '#location' },
    { label: 'Shipping Info', href: '#' },
    { label: 'Returns', href: '#' },
    { label: 'Size Guide', href: '#' },
    { label: 'FAQ', href: '#' },
  ],
}

const socialLinks = [
  { icon: InstagramIcon, label: 'Instagram', href: '#' },
  { icon: TwitterIcon, label: 'Twitter', href: '#' },
  { icon: FacebookIcon, label: 'Facebook', href: '#' },
  { icon: YoutubeIcon, label: 'YouTube', href: '#' },
]

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="relative pt-20 md:pt-32 pb-8">
      {/* Divider */}
      <div className="section-divider mb-20 md:mb-32" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Newsletter Section */}
        <ScrollReveal>
          <div className="relative glass-card rounded-3xl p-8 md:p-16 text-center mb-16 md:mb-24 overflow-hidden">
            {/* Frutiger Aero decorative elements */}
            <motion.div
              className="absolute top-0 right-0 w-64 h-64 rounded-full"
              style={{
                background: 'radial-gradient(circle at 30% 30%, rgba(22,194,213,0.1), transparent)',
              }}
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 6, repeat: Infinity }}
            />
            <motion.div
              className="absolute bottom-0 left-0 w-48 h-48 rounded-full"
              style={{
                background: 'radial-gradient(circle at 70% 70%, rgba(201,169,110,0.08), transparent)',
              }}
              animate={{ scale: [1, 1.15, 1] }}
              transition={{ duration: 8, repeat: Infinity }}
            />

            <div className="relative z-10">
              <span className="text-xs tracking-[0.2em] text-turquoise/70 uppercase font-medium">
                Stay Connected
              </span>
              <h2 className="text-2xl md:text-4xl font-light tracking-tight mt-3 mb-4">
                Join the{' '}
                <span className="font-serif italic text-transparent bg-clip-text bg-gradient-to-r from-turquoise to-white">
                  SOLEA
                </span>{' '}
                World
              </h2>
              <p className="text-white/40 text-sm md:text-base max-w-md mx-auto mb-8">
                Sé el primero en descubrir nuevas colecciones, ofertas exclusivas
                y las últimas tendencias en calzado premium.
              </p>

              {/* Visual email input (decorative, no form) */}
              <div className="max-w-md mx-auto">
                <div className="flex items-center gap-3 glass rounded-full p-1.5">
                  <div className="flex-1 flex items-center gap-2 px-4 py-2">
                    <Mail size={16} className="text-white/30" />
                    <span className="text-sm text-white/30">your@email.com</span>
                  </div>
                  <button className="btn-primary text-xs px-5 py-2.5 whitespace-nowrap">
                    Subscribe
                  </button>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Footer Grid */}
        <div className="grid grid-cols-2 md:grid-cols-12 gap-8 md:gap-8 mb-16 md:mb-20">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-4">
            <ScrollReveal>
              <div className="flex items-center gap-3 mb-4">
                <img
                  src="/images/logo.webp"
                  alt="SOLEA Logo"
                  className="h-8 w-auto object-contain"
                />
                <span className="text-lg font-light tracking-[0.25em] text-white">SOLEA</span>
              </div>
              <p className="text-sm text-white/40 leading-relaxed mb-6 max-w-xs">
                Artesanía excepcional desde 2001. Cada par de zapatos es una declaración
                de estilo, confort y compromiso con la excelencia.
              </p>

              {/* Contact Info */}
              <div className="space-y-2">
                <a href="#" className="flex items-center gap-2 text-sm text-white/40 hover:text-turquoise transition-colors">
                  <MapPin size={14} />
                  Via della Moda 42, Milano
                </a>
                <a href="#" className="flex items-center gap-2 text-sm text-white/40 hover:text-turquoise transition-colors">
                  <Phone size={14} />
                  +39 02 1234 5678
                </a>
              </div>
            </ScrollReveal>
          </div>

          {/* Shop Links */}
          <div className="col-span-1 md:col-span-2">
            <ScrollReveal delay={0.1}>
              <h4 className="text-xs tracking-[0.15em] text-white/60 uppercase font-medium mb-4">
                Shop
              </h4>
              <ul className="space-y-2.5">
                {footerLinks.shop.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-white/35 hover:text-turquoise transition-colors duration-300 inline-flex items-center gap-1 group"
                    >
                      {link.label}
                      <ArrowUpRight
                        size={10}
                        className="opacity-0 group-hover:opacity-100 transition-opacity"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </ScrollReveal>
          </div>

          {/* Company Links */}
          <div className="col-span-1 md:col-span-2">
            <ScrollReveal delay={0.15}>
              <h4 className="text-xs tracking-[0.15em] text-white/60 uppercase font-medium mb-4">
                Company
              </h4>
              <ul className="space-y-2.5">
                {footerLinks.company.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-white/35 hover:text-turquoise transition-colors duration-300 inline-flex items-center gap-1 group"
                    >
                      {link.label}
                      <ArrowUpRight
                        size={10}
                        className="opacity-0 group-hover:opacity-100 transition-opacity"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </ScrollReveal>
          </div>

          {/* Support Links */}
          <div className="col-span-1 md:col-span-2">
            <ScrollReveal delay={0.2}>
              <h4 className="text-xs tracking-[0.15em] text-white/60 uppercase font-medium mb-4">
                Support
              </h4>
              <ul className="space-y-2.5">
                {footerLinks.support.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-white/35 hover:text-turquoise transition-colors duration-300 inline-flex items-center gap-1 group"
                    >
                      {link.label}
                      <ArrowUpRight
                        size={10}
                        className="opacity-0 group-hover:opacity-100 transition-opacity"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </ScrollReveal>
          </div>

          {/* Social Column */}
          <div className="col-span-2 md:col-span-2">
            <ScrollReveal delay={0.25}>
              <h4 className="text-xs tracking-[0.15em] text-white/60 uppercase font-medium mb-4">
                Follow Us
              </h4>
              <div className="flex items-center gap-2">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    className="w-9 h-9 rounded-full glass flex items-center justify-center text-white/40 hover:text-turquoise hover:border-turquoise/30 transition-all duration-300"
                    aria-label={social.label}
                  >
                    <social.icon />
                  </a>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/5 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-xs text-white/25">
              © {currentYear} SOLEA. All rights reserved. Crafted with passion in Milano.
            </div>
            <div className="flex items-center gap-6">
              {['Privacy Policy', 'Terms of Service', 'Cookie Settings'].map((link) => (
                <a
                  key={link}
                  href="#"
                  className="text-xs text-white/25 hover:text-white/50 transition-colors"
                >
                  {link}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
