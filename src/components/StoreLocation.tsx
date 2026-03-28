import { motion } from 'framer-motion'
import { MapPin, Clock, Phone, Mail, Navigation } from 'lucide-react'
import ScrollReveal from './ScrollReveal'

/**
 * StoreLocation — Sección de ubicación del local:
 * - Imagen de mapa estilizada
 * - Info de contacto y horarios
 * - Diseño glass Frutiger Aero
 * - Botón de navegación visual
 */

const storeInfo = {
  address: 'Via della Moda 42, 20121 Milano MI, Italia',
  phone: '+39 02 1234 5678',
  email: 'hello@solea.com',
  hours: [
    { day: 'Lunes - Viernes', time: '10:00 - 20:00' },
    { day: 'Sábado', time: '10:00 - 22:00' },
    { day: 'Domingo', time: '12:00 - 19:00' },
  ],
}

const StoreLocation = () => {
  return (
    <section id="location" className="relative py-20 md:py-32">
      {/* Divider */}
      <div className="section-divider mb-20 md:mb-32" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <ScrollReveal>
          <div className="text-center mb-12 md:mb-16">
            <span className="text-xs tracking-[0.2em] text-turquoise/70 uppercase font-medium">
              Visit Us
            </span>
            <h2 className="text-3xl md:text-5xl font-light tracking-tight mt-3">
              Our{' '}
              <span className="font-serif italic text-transparent bg-clip-text bg-gradient-to-r from-turquoise to-white">
                Boutique
              </span>
            </h2>
            <p className="text-white/40 text-sm md:text-base mt-4 max-w-md mx-auto">
              Visita nuestra boutique flagship en el corazón de Milán y vive
              la experiencia SOLEA en persona.
            </p>
          </div>
        </ScrollReveal>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 md:gap-8">
          {/* Map Image — 3 columnas */}
          <ScrollReveal variant="fadeLeft" className="lg:col-span-3">
            <div className="relative aspect-[4/3] lg:aspect-auto lg:h-full rounded-2xl overflow-hidden group">
              <motion.img
                src="/images/store-map.webp"
                alt="SOLEA Store Location - Milano"
                className="w-full h-full object-cover min-h-[300px] lg:min-h-[450px]"
                loading="lazy"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.7 }}
              />
              {/* Overlay gradiente */}
              <div className="absolute inset-0 bg-gradient-to-t from-sapphire/80 via-transparent to-transparent" />

              {/* Pin marker flotante */}
              <motion.div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              >
                <div className="relative">
                  <div className="w-12 h-12 rounded-full bg-turquoise/90 flex items-center justify-center shadow-lg shadow-turquoise/30">
                    <MapPin size={22} className="text-white" />
                  </div>
                  {/* Pulse ring */}
                  <motion.div
                    className="absolute inset-0 rounded-full border-2 border-turquoise/40"
                    animate={{ scale: [1, 1.8], opacity: [0.6, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                </div>
              </motion.div>

              {/* Badge bottom */}
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                <div className="glass rounded-xl px-4 py-2.5">
                  <div className="text-xs text-white/50">Dirección</div>
                  <div className="text-sm text-white/90 font-medium">Via della Moda 42, Milano</div>
                </div>
                <a
                  href="https://maps.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full glass flex items-center justify-center text-turquoise hover:bg-turquoise/20 transition-all"
                  aria-label="Abrir en Google Maps"
                >
                  <Navigation size={18} />
                </a>
              </div>
            </div>
          </ScrollReveal>

          {/* Info Cards — 2 columnas */}
          <div className="lg:col-span-2 flex flex-col gap-4 md:gap-6">
            {/* Contact Card */}
            <ScrollReveal variant="fadeRight" delay={0.1}>
              <div className="glass-card rounded-2xl p-6 flex-1">
                <h3 className="text-lg font-light tracking-tight mb-5 flex items-center gap-2">
                  <MapPin size={18} className="text-turquoise" />
                  Contacto
                </h3>
                <div className="space-y-4">
                  <a
                    href="#"
                    className="flex items-start gap-3 text-sm text-white/50 hover:text-turquoise transition-colors group"
                  >
                    <MapPin size={16} className="text-white/30 mt-0.5 flex-shrink-0 group-hover:text-turquoise transition-colors" />
                    <span>{storeInfo.address}</span>
                  </a>
                  <a
                    href="tel:+390212345678"
                    className="flex items-center gap-3 text-sm text-white/50 hover:text-turquoise transition-colors group"
                  >
                    <Phone size={16} className="text-white/30 flex-shrink-0 group-hover:text-turquoise transition-colors" />
                    <span>{storeInfo.phone}</span>
                  </a>
                  <a
                    href="mailto:hello@solea.com"
                    className="flex items-center gap-3 text-sm text-white/50 hover:text-turquoise transition-colors group"
                  >
                    <Mail size={16} className="text-white/30 flex-shrink-0 group-hover:text-turquoise transition-colors" />
                    <span>{storeInfo.email}</span>
                  </a>
                </div>
              </div>
            </ScrollReveal>

            {/* Hours Card */}
            <ScrollReveal variant="fadeRight" delay={0.2}>
              <div className="glass-card rounded-2xl p-6 flex-1">
                <h3 className="text-lg font-light tracking-tight mb-5 flex items-center gap-2">
                  <Clock size={18} className="text-turquoise" />
                  Horarios
                </h3>
                <div className="space-y-3">
                  {storeInfo.hours.map((schedule) => (
                    <div
                      key={schedule.day}
                      className="flex items-center justify-between text-sm"
                    >
                      <span className="text-white/50">{schedule.day}</span>
                      <span className="text-white/80 font-medium">{schedule.time}</span>
                    </div>
                  ))}
                </div>

                {/* Open now indicator */}
                <motion.div
                  className="mt-5 pt-4 border-t border-white/5 flex items-center gap-2"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 }}
                >
                  <motion.span
                    className="w-2 h-2 rounded-full bg-green-400"
                    animate={{ opacity: [1, 0.4, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                  <span className="text-xs text-green-400/80 font-medium">Abierto ahora</span>
                </motion.div>
              </div>
            </ScrollReveal>

            {/* CTA Card */}
            <ScrollReveal variant="fadeRight" delay={0.3}>
              <div className="glass-card rounded-2xl p-6 text-center relative overflow-hidden">
                {/* Decorative Frutiger Aero bubble */}
                <motion.div
                  className="absolute -top-8 -right-8 w-24 h-24 rounded-full"
                  style={{
                    background: 'radial-gradient(circle, rgba(22,194,213,0.1), transparent)',
                  }}
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 4, repeat: Infinity }}
                />
                <p className="text-sm text-white/50 mb-4">
                  ¿Prefieres comprar online? Envío gratuito a todo el mundo.
                </p>
                <a href="#featured" className="btn-primary inline-flex items-center gap-2 text-xs">
                  Shop Online
                  <Navigation size={14} />
                </a>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  )
}

export default StoreLocation
