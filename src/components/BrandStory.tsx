import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import ScrollReveal from './ScrollReveal'

/**
 * BrandStory — Sección de historia de marca:
 * - Imágenes con parallax sutil
 * - Timeline visual con milestones
 * - Cifras clave animadas
 * - Efecto glass y gradiente Frutiger Aero
 */

const milestones = [
  { year: '2001', title: 'The Beginning', description: 'Nacimos en un pequeño taller en Milán con la visión de crear zapatos que combinan arte y confort.' },
  { year: '2010', title: 'Global Expansion', description: 'Apertura de boutiques en París, Tokio y Nueva York. La artesanía italiana llega al mundo.' },
  { year: '2018', title: 'Sustainable Future', description: 'Lanzamos nuestra línea eco-friendly, utilizando materiales reciclados y procesos sostenibles.' },
  { year: '2026', title: 'Digital Era', description: 'Innovación en diseño digital y personalización con IA para una experiencia única.' },
]

const stats = [
  { value: '25', suffix: '+', label: 'Años de experiencia' },
  { value: '500', suffix: 'K+', label: 'Pares vendidos' },
  { value: '45', suffix: '', label: 'Países' },
  { value: '98', suffix: '%', label: 'Satisfacción' },
]

const BrandStory = () => {
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const parallaxY = useTransform(scrollYProgress, [0, 1], [100, -100])
  const parallaxOpacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0])

  return (
    <section id="story" ref={sectionRef} className="relative py-20 md:py-32 overflow-hidden">
      {/* Divider */}
      <div className="section-divider mb-20 md:mb-32" />

      {/* Full-width background image con parallax */}
      <motion.div className="absolute inset-0 pointer-events-none" style={{ y: parallaxY }}>
        <div
          className="absolute inset-0"
          style={{
            background: `
              radial-gradient(ellipse at 20% 50%, rgba(22,194,213,0.05) 0%, transparent 50%),
              radial-gradient(ellipse at 80% 50%, rgba(201,169,110,0.04) 0%, transparent 50%)
            `,
          }}
        />
      </motion.div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Story Intro */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-20 items-center mb-20 md:mb-32">
          {/* Image Side */}
          <ScrollReveal variant="fadeLeft">
            <div className="relative">
              <motion.div
                className="relative aspect-[4/5] rounded-2xl overflow-hidden"
                style={{ opacity: parallaxOpacity }}
              >
                <img
                  src="/images/brand-story.webp"
                  alt="SOLEA craftsmanship"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                {/* Frutiger Aero glass overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-sapphire via-sapphire/20 to-transparent" />

                {/* Floating badge */}
                <motion.div
                  className="absolute bottom-6 left-6 glass rounded-xl px-5 py-3"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 }}
                >
                  <span className="text-xs tracking-wider text-turquoise uppercase font-medium block">Since</span>
                  <span className="text-2xl font-serif italic text-white">2001</span>
                </motion.div>
              </motion.div>

              {/* Decorative element */}
              <motion.div
                className="absolute -top-4 -right-4 w-24 h-24 rounded-full border border-turquoise/10"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              />
              <motion.div
                className="absolute -bottom-6 -left-6 w-32 h-32 rounded-full border border-gold/10"
                animate={{ rotate: -360 }}
                transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
              />
            </div>
          </ScrollReveal>

          {/* Text Side */}
          <div>
            <ScrollReveal>
              <span className="text-xs tracking-[0.2em] text-turquoise/70 uppercase font-medium">
                Our Heritage
              </span>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <h2 className="text-3xl md:text-5xl font-light tracking-tight mt-3 mb-6">
                Crafted with{' '}
                <span className="font-serif italic text-transparent bg-clip-text bg-gradient-to-r from-turquoise to-gold-light">
                  Passion
                </span>
              </h2>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <p className="text-white/50 leading-relaxed mb-4">
                En SOLEA, cada zapato es una obra de arte. Nuestros artesanos dedican más de
                80 horas a cada par, utilizando técnicas centenarias italianas combinadas con
                innovación tecnológica de vanguardia. Cada puntada, cada corte, cada detalle
                refleja nuestra obsesión por la perfección.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.3}>
              <p className="text-white/50 leading-relaxed mb-8">
                Desde nuestro taller en Milán hasta las calles de las ciudades más sofisticadas
                del mundo, SOLEA representa la fusión perfecta entre tradición y modernidad.
                Creemos que los zapatos no son solo accesorios, sino extensiones de tu
                personalidad.
              </p>
            </ScrollReveal>

            {/* Stats Grid */}
            <ScrollReveal delay={0.4}>
              <div className="grid grid-cols-2 gap-6">
                {stats.map((stat) => (
                  <div key={stat.label} className="py-3 border-l border-turquoise/20 pl-4">
                    <div className="text-2xl md:text-3xl font-light text-white">
                      {stat.value}
                      <span className="text-turquoise">{stat.suffix}</span>
                    </div>
                    <div className="text-xs text-white/40 mt-1 tracking-wide">{stat.label}</div>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </div>

        {/* Timeline */}
        <ScrollReveal>
          <div className="text-center mb-12 md:mb-16">
            <span className="text-xs tracking-[0.2em] text-turquoise/70 uppercase font-medium">
              Our Journey
            </span>
            <h3 className="text-2xl md:text-4xl font-light tracking-tight mt-2">
              Key <span className="font-serif italic">Milestones</span>
            </h3>
          </div>
        </ScrollReveal>

        <div className="relative">
          {/* Timeline Line */}
          <div className="hidden md:block absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-y-1/2" />

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 md:gap-8">
            {milestones.map((milestone, index) => (
              <ScrollReveal key={milestone.year} delay={index * 0.15} variant="fadeUp">
                <div className="relative glass-card rounded-2xl p-6 text-center group">
                  {/* Timeline dot */}
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-sapphire border-2 border-turquoise/50 group-hover:border-turquoise transition-colors duration-500 z-10 hidden md:block" />

                  <span className="text-3xl md:text-4xl font-serif italic text-turquoise/60">
                    {milestone.year}
                  </span>
                  <h4 className="text-base md:text-lg font-medium mt-2 mb-2">{milestone.title}</h4>
                  <p className="text-xs md:text-sm text-white/40 leading-relaxed">
                    {milestone.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default BrandStory
