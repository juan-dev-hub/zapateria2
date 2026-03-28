import { motion } from 'framer-motion'
import { ArrowRight, Play } from 'lucide-react'

/**
 * Hero — Sección principal impactante con:
 * - Imagen de fondo con overlay gradiente
 * - Soporte alternativo para video (descomentar para usar)
 * - Texto con animación escalonada
 * - CTAs con efecto Frutiger Aero glossy
 * - Indicador de scroll animado
 */
const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* === Fondo de imagen === */}
      <div className="absolute inset-0">
        <img
          src="/images/hero-bg.webp"
          alt="Premium shoes collection"
          className="w-full h-full object-cover"
          loading="eager"
        />

        {/* Overlay gradiente Frutiger Aero */}
        <div className="absolute inset-0 gradient-overlay-hero" />

        {/* Efectos Frutiger Aero — Esferas translúcidas */}
        <motion.div
          className="absolute top-20 right-[10%] w-72 h-72 rounded-full"
          style={{
            background: 'radial-gradient(circle at 30% 30%, rgba(22,194,213,0.12), rgba(22,194,213,0.02), transparent)',
            filter: 'blur(1px)',
            border: '1px solid rgba(22,194,213,0.08)',
          }}
          animate={{
            y: [0, -20, 0],
            scale: [1, 1.05, 1],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute bottom-32 left-[5%] w-48 h-48 rounded-full"
          style={{
            background: 'radial-gradient(circle at 70% 30%, rgba(255,255,255,0.06), transparent)',
            filter: 'blur(1px)',
            border: '1px solid rgba(255,255,255,0.05)',
          }}
          animate={{
            y: [0, 15, 0],
            scale: [1, 1.08, 1],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Alternativa de video (descomentar para usar en lugar de la imagen):
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        >
          <source src="/images/hero-bg.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 gradient-overlay-hero" />
        */}
      </div>

      {/* === Contenido === */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-24 pb-16 md:pt-32 md:pb-24">
        <div className="max-w-2xl">
          {/* Badge */}
          <motion.div
            className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 mb-6 md:mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-turquoise animate-pulse" />
            <span className="text-xs md:text-sm font-medium tracking-wider text-white/80 uppercase">
              New Collection 2026
            </span>
          </motion.div>

          {/* Título Principal */}
          <motion.h1
            className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-light tracking-tight leading-[1.05] mb-4 md:mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <span className="block text-white">Walk in</span>
            <span className="block font-serif italic text-transparent bg-clip-text bg-gradient-to-r from-turquoise via-turquoise-light to-white">
              Elegance
            </span>
          </motion.h1>

          {/* Subtítulo */}
          <motion.p
            className="text-base md:text-lg lg:text-xl text-white/60 max-w-md mb-8 md:mb-10 leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
          >
            Artesanía excepcional que combina diseño contemporáneo con
            materiales nobles. Cada paso, una declaración de estilo.
          </motion.p>

          {/* CTAs */}
          <motion.div
            className="flex flex-wrap items-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            <a href="#featured" className="btn-primary inline-flex items-center gap-2">
              Explore Collection
              <ArrowRight size={16} />
            </a>
            <a href="#story" className="btn-secondary inline-flex items-center gap-2">
              <Play size={14} />
              Our Story
            </a>
          </motion.div>

          {/* Stats rápidos */}
          <motion.div
            className="flex items-center gap-8 mt-12 md:mt-16 pt-8 border-t border-white/10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.0 }}
          >
            {[
              { value: '25+', label: 'Years of Craft' },
              { value: '50K', label: 'Happy Clients' },
              { value: '100%', label: 'Handmade' },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-xl md:text-2xl font-light text-turquoise">{stat.value}</div>
                <div className="text-xs text-white/40 mt-1 tracking-wide uppercase">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* === Indicador de Scroll === */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
      >
        <span className="text-[10px] tracking-[0.2em] text-white/30 uppercase">Scroll</span>
        <motion.div
          className="w-5 h-8 rounded-full border border-white/20 flex items-start justify-center p-1"
          animate={{ borderColor: ['rgba(255,255,255,0.2)', 'rgba(22,194,213,0.4)', 'rgba(255,255,255,0.2)'] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          <motion.div
            className="w-1 h-1.5 rounded-full bg-turquoise"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          />
        </motion.div>
      </motion.div>
    </section>
  )
}

export default Hero
