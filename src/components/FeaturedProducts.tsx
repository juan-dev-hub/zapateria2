import { useState, useCallback, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, ShoppingBag } from 'lucide-react'
import ScrollReveal from './ScrollReveal'

/**
 * FeaturedProducts — Carrusel de productos destacados:
 * - Animación Framer Motion con drag y auto-play
 * - Cards con efecto glass Frutiger Aero
 * - Indicadores de dot navigation
 * - Diseño mobile-first responsive
 */

interface Product {
  id: number
  name: string
  category: string
  price: number
  image: string
  color: string
}

const products: Product[] = [
  {
    id: 1,
    name: 'Aero Step Elite',
    category: 'Running',
    price: 289,
    image: '/images/carousel-1.webp',
    color: 'from-turquoise/20 to-sapphire-light/20',
  },
  {
    id: 2,
    name: 'Cloud Walker Pro',
    category: 'Lifestyle',
    price: 245,
    image: '/images/carousel-2.webp',
    color: 'from-white/10 to-ice/20',
  },
  {
    id: 3,
    name: 'Midnight Oxford',
    category: 'Formal',
    price: 349,
    image: '/images/carousel-3.webp',
    color: 'from-gold/15 to-sapphire/20',
  },
  {
    id: 4,
    name: 'Terra Explorer',
    category: 'Outdoor',
    price: 275,
    image: '/images/carousel-4.webp',
    color: 'from-turquoise-muted/20 to-sapphire/20',
  },
  {
    id: 5,
    name: 'Luna Knit',
    category: 'Casual',
    price: 199,
    image: '/images/carousel-5.webp',
    color: 'from-purple-400/15 to-sapphire/20',
  },
  {
    id: 6,
    name: 'Velocity Pro',
    category: 'Training',
    price: 259,
    image: '/images/carousel-6.webp',
    color: 'from-turquoise/15 to-sapphire-light/20',
  },
]

const FeaturedProducts = () => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [direction, setDirection] = useState(0)
  const autoplayRef = useRef<ReturnType<typeof setInterval> | null>(null)

  // Auto-play del carrusel
  const startAutoplay = useCallback(() => {
    if (autoplayRef.current) clearInterval(autoplayRef.current)
    autoplayRef.current = setInterval(() => {
      setDirection(1)
      setCurrentIndex((prev) => (prev + 1) % products.length)
    }, 5000)
  }, [])

  useEffect(() => {
    startAutoplay()
    return () => {
      if (autoplayRef.current) clearInterval(autoplayRef.current)
    }
  }, [startAutoplay])

  const handleNavigate = (newDirection: number) => {
    setDirection(newDirection)
    setCurrentIndex((prev) => {
      if (newDirection === 1) return (prev + 1) % products.length
      return prev === 0 ? products.length - 1 : prev - 1
    })
    startAutoplay() // Reset autoplay on manual navigation
  }

  const variants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 300 : -300,
      opacity: 0,
      scale: 0.95,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -300 : 300,
      opacity: 0,
      scale: 0.95,
    }),
  }

  return (
    <section id="featured" className="relative py-20 md:py-32 overflow-hidden">
      {/* Frutiger Aero Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-0 left-1/4 w-96 h-96 rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(22,194,213,0.04) 0%, transparent 70%)',
          }}
        />
        <div
          className="absolute bottom-0 right-1/4 w-80 h-80 rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(255,255,255,0.02) 0%, transparent 70%)',
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12 md:mb-16">
            <div>
              <span className="text-xs tracking-[0.2em] text-turquoise/70 uppercase font-medium">
                Curated Selection
              </span>
              <h2 className="text-3xl md:text-5xl font-light tracking-tight mt-2">
                Featured{' '}
                <span className="font-serif italic text-transparent bg-clip-text bg-gradient-to-r from-turquoise to-white">
                  Products
                </span>
              </h2>
            </div>
            <p className="text-sm text-white/50 max-w-sm">
              Descubre nuestra selección cuidadosamente curada de los mejores zapatos de la temporada.
            </p>
          </div>
        </ScrollReveal>

        {/* Carousel */}
        <div className="relative">
          {/* Navigation Buttons */}
          <div className="absolute top-1/2 -translate-y-1/2 -left-2 md:-left-6 z-20">
            <button
              onClick={() => handleNavigate(-1)}
              className="w-10 h-10 md:w-12 md:h-12 rounded-full glass flex items-center justify-center text-white/70 hover:text-turquoise transition-all duration-300 hover:scale-110"
              aria-label="Previous product"
            >
              <ChevronLeft size={20} />
            </button>
          </div>
          <div className="absolute top-1/2 -translate-y-1/2 -right-2 md:-right-6 z-20">
            <button
              onClick={() => handleNavigate(1)}
              className="w-10 h-10 md:w-12 md:h-12 rounded-full glass flex items-center justify-center text-white/70 hover:text-turquoise transition-all duration-300 hover:scale-110"
              aria-label="Next product"
            >
              <ChevronRight size={20} />
            </button>
          </div>

          {/* Cards Container */}
          <div className="overflow-hidden mx-8 md:mx-16">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: 'spring', stiffness: 300, damping: 30 },
                  opacity: { duration: 0.3 },
                }}
                className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8"
              >
                {/* Image Side */}
                <div
                  className={`relative aspect-[4/5] md:aspect-[3/4] rounded-2xl overflow-hidden bg-gradient-to-br ${products[currentIndex].color}`}
                >
                  <img
                    src={products[currentIndex].image}
                    alt={products[currentIndex].name}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  {/* Overlay inferior */}
                  <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-sapphire/80 to-transparent" />

                  {/* Badge de categoría */}
                  <div className="absolute top-4 left-4">
                    <span className="glass text-xs tracking-wider uppercase font-medium text-white/80 px-3 py-1 rounded-full">
                      {products[currentIndex].category}
                    </span>
                  </div>
                </div>

                {/* Info Side */}
                <div className="flex flex-col justify-center py-4">
                  <span className="text-xs tracking-[0.15em] text-turquoise/60 uppercase mb-2">
                    {String(currentIndex + 1).padStart(2, '0')} / {String(products.length).padStart(2, '0')}
                  </span>
                  <h3 className="text-3xl md:text-4xl lg:text-5xl font-light tracking-tight mb-4">
                    {products[currentIndex].name}
                  </h3>
                  <p className="text-white/50 text-sm md:text-base leading-relaxed mb-6 max-w-sm">
                    Diseñado con materiales premium y una atención al detalle que marca la diferencia
                    en cada paso que das. Confort y estilo en perfecta armonía.
                  </p>
                  <div className="text-2xl md:text-3xl font-light text-turquoise mb-8">
                    ${products[currentIndex].price}
                  </div>
                  <div className="flex items-center gap-4">
                    <button className="btn-primary inline-flex items-center gap-2">
                      <ShoppingBag size={16} />
                      Add to Bag
                    </button>
                    <span className="text-xs text-white/30">Free shipping worldwide</span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Dot Navigation */}
          <div className="flex items-center justify-center gap-2 mt-8 md:mt-12">
            {products.map((_, i) => (
              <button
                key={i}
                onClick={() => {
                  setDirection(i > currentIndex ? 1 : -1)
                  setCurrentIndex(i)
                  startAutoplay()
                }}
                className="group relative"
                aria-label={`Go to product ${i + 1}`}
              >
                <div
                  className={`w-2 h-2 rounded-full transition-all duration-500 ${
                    i === currentIndex
                      ? 'bg-turquoise w-8'
                      : 'bg-white/20 group-hover:bg-white/40'
                  }`}
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default FeaturedProducts
