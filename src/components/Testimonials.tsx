import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react'
import ScrollReveal from './ScrollReveal'

/**
 * Testimonials — Sección de testimonios de clientes:
 * - Tarjetas de comentarios con avatares
 * - Rating con estrellas
 * - Carrusel automático con Framer Motion
 * - Diseño glass Frutiger Aero
 */

interface Testimonial {
  id: number
  name: string
  role: string
  avatar: string
  rating: number
  text: string
  product: string
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Isabella Moretti',
    role: 'Fashion Designer',
    avatar: '/images/avatar-1.webp',
    rating: 5,
    text: 'Los zapatos SOLEA han transformado mi guardarropa. La artesanía es impecable y el confort es incomparable. Cada par que he comprado se ha convertido en mi favorito absoluto.',
    product: 'Midnight Oxford',
  },
  {
    id: 2,
    name: 'Carlos Ríos',
    role: 'Entrepreneur',
    avatar: '/images/avatar-2.webp',
    rating: 5,
    text: 'He probado docenas de marcas premium, pero ninguna se compara con SOLEA. La atención al detalle en cada puntada es evidente. Mis colegas siempre me preguntan dónde los compro.',
    product: 'Aero Step Elite',
  },
  {
    id: 3,
    name: 'Sofia Nakamura',
    role: 'Art Director',
    avatar: '/images/avatar-3.webp',
    rating: 5,
    text: 'El Cloud Walker Pro es simplemente perfecto. Lo uso desde reuniones de negocios hasta cenas elegantes. La versatilidad y el diseño son exactamente lo que buscaba.',
    product: 'Cloud Walker Pro',
  },
  {
    id: 4,
    name: 'André Beaumont',
    role: 'Architect',
    avatar: '/images/avatar-4.webp',
    rating: 5,
    text: 'Como alguien que pasa horas de pie, encontrar zapatos que combinen estilo y confort era un desafío. SOLEA lo ha logrado de manera extraordinaria. Inversión que vale cada céntimo.',
    product: 'Terra Explorer',
  },
  {
    id: 5,
    name: 'Valentina Cruz',
    role: 'Model & Influencer',
    avatar: '/images/avatar-5.webp',
    rating: 5,
    text: 'La calidad de los materiales y el diseño minimalista hacen que cada par de SOLEA sea una pieza de arte. Mis seguidores siempre quedan impresionados. Totalmente recomendados.',
    product: 'Luna Knit',
  },
]

const StarRating = ({ rating }: { rating: number }) => (
  <div className="flex items-center gap-0.5">
    {[1, 2, 3, 4, 5].map((star) => (
      <Star
        key={star}
        size={14}
        className={
          star <= rating
            ? 'text-gold fill-gold'
            : 'text-white/20'
        }
      />
    ))}
  </div>
)

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [direction, setDirection] = useState(1)

  // Auto-play cada 6 segundos
  useEffect(() => {
    const interval = setInterval(() => {
      setDirection(1)
      setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    }, 6000)
    return () => clearInterval(interval)
  }, [])

  const handleNavigate = (dir: number) => {
    setDirection(dir)
    setCurrentIndex((prev) => {
      if (dir === 1) return (prev + 1) % testimonials.length
      return prev === 0 ? testimonials.length - 1 : prev - 1
    })
  }

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 200 : -200,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -200 : 200,
      opacity: 0,
    }),
  }

  return (
    <section id="testimonials" className="relative py-20 md:py-32">
      {/* Divider */}
      <div className="section-divider mb-20 md:mb-32" />

      {/* Background Frutiger Aero */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute top-1/3 right-0 w-[500px] h-[500px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(201,169,110,0.04) 0%, transparent 70%)',
          }}
        />
        <div
          className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(22,194,213,0.03) 0%, transparent 70%)',
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <ScrollReveal>
          <div className="text-center mb-12 md:mb-20">
            <span className="text-xs tracking-[0.2em] text-gold/70 uppercase font-medium">
              What Our Clients Say
            </span>
            <h2 className="text-3xl md:text-5xl font-light tracking-tight mt-3">
              Client{' '}
              <span className="font-serif italic text-transparent bg-clip-text bg-gradient-to-r from-gold to-white">
                Testimonials
              </span>
            </h2>
            <p className="text-white/40 text-sm md:text-base mt-4 max-w-lg mx-auto">
              Miles de clientes satisfechos confían en SOLEA para cada paso importante de su vida.
            </p>
          </div>
        </ScrollReveal>

        {/* Testimonial Cards Grid (Desktop) / Carousel (Mobile) */}
        <div className="relative">
          {/* Desktop Grid — 3 tarjetas visibles */}
          <div className="hidden lg:grid lg:grid-cols-3 gap-6">
            {testimonials.slice(0, 3).map((t, i) => (
              <ScrollReveal key={t.id} variant={i === 0 ? 'fadeLeft' : i === 2 ? 'fadeRight' : 'fadeUp'} delay={i * 0.1}>
                <motion.div
                  className="glass-card rounded-2xl p-6 md:p-8 h-full flex flex-col"
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Quote icon */}
                  <Quote size={28} className="text-turquoise/20 mb-4" />

                  {/* Text */}
                  <p className="text-white/60 text-sm leading-relaxed flex-1 mb-6">
                    &ldquo;{t.text}&rdquo;
                  </p>

                  {/* Product tag */}
                  <span className="text-[10px] tracking-[0.15em] text-turquoise/50 uppercase font-medium mb-4">
                    Purchased: {t.product}
                  </span>

                  {/* Bottom: avatar + info */}
                  <div className="flex items-center gap-3 pt-4 border-t border-white/5">
                    <img
                      src={t.avatar}
                      alt={t.name}
                      className="w-10 h-10 rounded-full object-cover ring-1 ring-white/10"
                      loading="lazy"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-white/90 truncate">{t.name}</div>
                      <div className="text-xs text-white/40">{t.role}</div>
                    </div>
                    <StarRating rating={t.rating} />
                  </div>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>

          {/* Mobile / Tablet Carousel */}
          <div className="lg:hidden">
            {/* Navigation */}
            <div className="flex items-center justify-center gap-3 mb-8">
              <button
                onClick={() => handleNavigate(-1)}
                className="w-9 h-9 rounded-full glass flex items-center justify-center text-white/60 hover:text-turquoise transition-all"
                aria-label="Previous"
              >
                <ChevronLeft size={18} />
              </button>
              <span className="text-xs text-white/30 tracking-wider">
                {currentIndex + 1} / {testimonials.length}
              </span>
              <button
                onClick={() => handleNavigate(1)}
                className="w-9 h-9 rounded-full glass flex items-center justify-center text-white/60 hover:text-turquoise transition-all"
                aria-label="Next"
              >
                <ChevronRight size={18} />
              </button>
            </div>

            {/* Card */}
            <div className="overflow-hidden">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={currentIndex}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
                  className="glass-card rounded-2xl p-6 md:p-8"
                >
                  <Quote size={28} className="text-turquoise/20 mb-4" />
                  <p className="text-white/60 text-sm md:text-base leading-relaxed mb-6">
                    &ldquo;{testimonials[currentIndex].text}&rdquo;
                  </p>
                  <span className="text-[10px] tracking-[0.15em] text-turquoise/50 uppercase font-medium mb-4 block">
                    Purchased: {testimonials[currentIndex].product}
                  </span>
                  <div className="flex items-center gap-3 pt-4 border-t border-white/5">
                    <img
                      src={testimonials[currentIndex].avatar}
                      alt={testimonials[currentIndex].name}
                      className="w-10 h-10 rounded-full object-cover ring-1 ring-white/10"
                      loading="lazy"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-white/90 truncate">
                        {testimonials[currentIndex].name}
                      </div>
                      <div className="text-xs text-white/40">{testimonials[currentIndex].role}</div>
                    </div>
                    <StarRating rating={testimonials[currentIndex].rating} />
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Dots */}
            <div className="flex items-center justify-center gap-2 mt-6">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setDirection(i > currentIndex ? 1 : -1)
                    setCurrentIndex(i)
                  }}
                  aria-label={`Testimonial ${i + 1}`}
                >
                  <div
                    className={`w-2 h-2 rounded-full transition-all duration-400 ${
                      i === currentIndex
                        ? 'bg-gold w-6'
                        : 'bg-white/20'
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Extra testimonials row (Desktop) */}
          <ScrollReveal className="hidden lg:block mt-6">
            <div className="grid lg:grid-cols-2 gap-6">
              {testimonials.slice(3).map((t) => (
                <motion.div
                  key={t.id}
                  className="glass-card rounded-2xl p-6 flex items-start gap-4"
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.3 }}
                >
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="w-12 h-12 rounded-full object-cover ring-1 ring-white/10 flex-shrink-0 mt-1"
                    loading="lazy"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <div className="text-sm font-medium text-white/90">{t.name}</div>
                        <div className="text-xs text-white/40">{t.role}</div>
                      </div>
                      <StarRating rating={t.rating} />
                    </div>
                    <p className="text-white/50 text-sm leading-relaxed">
                      &ldquo;{t.text}&rdquo;
                    </p>
                    <span className="text-[10px] tracking-[0.15em] text-turquoise/50 uppercase font-medium mt-2 block">
                      Purchased: {t.product}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}

export default Testimonials
