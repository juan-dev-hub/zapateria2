import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import ScrollReveal from './ScrollReveal'

/**
 * SeasonalCollections — Grid de colecciones estacionales:
 * - Diseño asimétrico con parallax sutil
 * - Efecto glass Frutiger Aero en hover
 * - Gradientes temáticos por estación
 */
const collections = [
  {
    id: 1,
    title: 'Winter Noir',
    subtitle: 'Elegancia oscura',
    description: 'Piezas hechas para las noches más frías, con materiales nobles que protegen con estilo.',
    image: '/images/collection-winter.webp',
    gradient: 'from-sapphire-dark via-sapphire to-turquoise-muted/30',
    size: 'large',
  },
  {
    id: 2,
    title: 'Spring Bloom',
    subtitle: 'Frescura renovada',
    description: 'Colores vibrantes y texturas ligeras para una temporada llena de energía.',
    image: '/images/collection-spring.webp',
    gradient: 'from-pink-900/40 via-sapphire-light to-turquoise/20',
    size: 'small',
  },
  {
    id: 3,
    title: 'Summer Breeze',
    subtitle: 'Confort sin límites',
    description: 'Diseños transpirables y flexibles para tus aventuras estivales.',
    image: '/images/collection-summer.webp',
    gradient: 'from-cyan-900/40 via-turquoise-muted to-sapphire-light/20',
    size: 'small',
  },
  {
    id: 4,
    title: 'Autumn Classic',
    subtitle: 'Tradición moderna',
    description: 'Tonos terrosos y líneas atemporales que definen la sofisticación otoñal.',
    image: '/images/collection-autumn.webp',
    gradient: 'from-amber-900/40 via-sapphire to-turquoise/20',
    size: 'large',
  },
]

const SeasonalCollections = () => {
  return (
    <section id="seasonal" className="relative py-20 md:py-32">
      {/* Divider */}
      <div className="section-divider mb-20 md:mb-32" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <ScrollReveal>
          <div className="text-center mb-12 md:mb-20">
            <span className="text-xs tracking-[0.2em] text-turquoise/70 uppercase font-medium">
              Explore by Season
            </span>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-light tracking-tight mt-3">
              Seasonal{' '}
              <span className="font-serif italic text-transparent bg-clip-text bg-gradient-to-r from-turquoise to-white">
                Collections
              </span>
            </h2>
            <p className="text-white/40 text-sm md:text-base mt-4 max-w-lg mx-auto">
              Cada temporada trae una nueva historia. Explora colecciones diseñadas para inspirar
              y transformar tu estilo con cada cambio de estación.
            </p>
          </div>
        </ScrollReveal>

        {/* Collections Grid — Asimétrico */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          {collections.map((collection, index) => {
            const isLarge = collection.size === 'large'
            return (
              <ScrollReveal
                key={collection.id}
                variant={index % 2 === 0 ? 'fadeLeft' : 'fadeRight'}
                delay={index * 0.1}
              >
                <motion.div
                  className={`group relative overflow-hidden rounded-2xl cursor-pointer ${
                    isLarge ? 'aspect-[4/3] md:aspect-[16/10]' : 'aspect-[4/3] md:aspect-[4/3]'
                  }`}
                  whileHover="hover"
                  initial="idle"
                >
                  {/* Background Image */}
                  <motion.img
                    src={collection.image}
                    alt={collection.title}
                    className="absolute inset-0 w-full h-full object-cover"
                    loading="lazy"
                    variants={{
                      idle: { scale: 1 },
                      hover: { scale: 1.05 },
                    }}
                    transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
                  />

                  {/* Gradient Overlay */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${collection.gradient} opacity-80 group-hover:opacity-70 transition-opacity duration-500`} />

                  {/* Frutiger Aero Glossy Edge */}
                  <div className="absolute inset-0 rounded-2xl ring-1 ring-white/10 group-hover:ring-white/20 transition-all duration-500" />

                  {/* Content */}
                  <div className="relative z-10 h-full flex flex-col justify-end p-6 md:p-10">
                    {/* Top badge */}
                    <motion.div
                      className="absolute top-4 right-4 w-10 h-10 rounded-full glass flex items-center justify-center"
                      variants={{
                        idle: { scale: 1, opacity: 0.6 },
                        hover: { scale: 1.1, opacity: 1 },
                      }}
                    >
                      <ArrowUpRight size={16} className="text-white" />
                    </motion.div>

                    <div>
                      <span className="text-xs tracking-[0.15em] text-turquoise/70 uppercase font-medium">
                        {collection.subtitle}
                      </span>
                      <h3 className="text-2xl md:text-3xl lg:text-4xl font-light tracking-tight mt-1 mb-3">
                        {collection.title}
                      </h3>
                      <p className="text-white/50 text-sm md:text-base max-w-md leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-500 translate-y-2 group-hover:translate-y-0">
                        {collection.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </ScrollReveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default SeasonalCollections
