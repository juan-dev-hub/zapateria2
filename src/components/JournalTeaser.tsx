import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Heart, ArrowRight, Camera } from 'lucide-react'
import ScrollReveal from './ScrollReveal'

/**
 * JournalTeaser — Sección de Instagram / Journal:
 * - Grid de imágenes estilo masonry
 * - Hover con overlay y likes
 * - Link a journal/blog
 */

interface JournalPost {
  id: number
  image: string
  category: string
  title: string
  likes: number
  aspect: 'tall' | 'wide' | 'square'
}

const posts: JournalPost[] = [
  {
    id: 1,
    image: '/images/journal-1.webp',
    category: 'Behind the Scenes',
    title: 'The Art of Leather Selection',
    likes: 2847,
    aspect: 'tall',
  },
  {
    id: 2,
    image: '/images/journal-2.webp',
    category: 'Style Guide',
    title: '5 Ways to Style Oxfords This Season',
    likes: 1923,
    aspect: 'square',
  },
  {
    id: 3,
    image: '/images/journal-3.webp',
    category: 'Sustainability',
    title: 'Our Path to Carbon Neutrality',
    likes: 3156,
    aspect: 'wide',
  },
  {
    id: 4,
    image: '/images/journal-4.webp',
    category: 'Travel',
    title: 'Shoes for Every City: A Global Guide',
    likes: 2198,
    aspect: 'square',
  },
  {
    id: 5,
    image: '/images/journal-5.webp',
    category: 'Craftsmanship',
    title: 'A Day with Our Master Artisans',
    likes: 4012,
    aspect: 'tall',
  },
  {
    id: 6,
    image: '/images/journal-6.webp',
    category: 'Trends',
    title: 'What\'s Coming: FW26 Preview',
    likes: 1876,
    aspect: 'wide',
  },
]

const JournalTeaser = () => {
  const [hoveredId, setHoveredId] = useState<number | null>(null)

  const getAspectClass = (aspect: string) => {
    switch (aspect) {
      case 'tall':
        return 'aspect-[3/4] md:aspect-[3/5]'
      case 'wide':
        return 'aspect-[4/3] md:aspect-[16/9]'
      default:
        return 'aspect-square'
    }
  }

  return (
    <section id="journal" className="relative py-20 md:py-32">
      {/* Divider */}
      <div className="section-divider mb-20 md:mb-32" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12 md:mb-16">
            <div>
              <span className="text-xs tracking-[0.2em] text-turquoise/70 uppercase font-medium flex items-center gap-2">
                <Camera size={14} />
                @solea.official
              </span>
              <h2 className="text-3xl md:text-5xl font-light tracking-tight mt-2">
                The{' '}
                <span className="font-serif italic text-transparent bg-clip-text bg-gradient-to-r from-turquoise to-white">
                  Journal
                </span>
              </h2>
              <p className="text-white/40 text-sm mt-3 max-w-md">
                Historias de artesanía, estilo y aventura. Sigue nuestro viaje
                a través del mundo del calzado premium.
              </p>
            </div>
            <a
              href="#journal"
              className="btn-secondary inline-flex items-center gap-2 self-start md:self-auto"
            >
              Read More
              <ArrowRight size={14} />
            </a>
          </div>
        </ScrollReveal>

        {/* Instagram Grid — Masonry Style */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
          {posts.map((post, index) => (
            <ScrollReveal
              key={post.id}
              variant="scale"
              delay={index * 0.08}
              className={`${index === 0 ? 'row-span-2' : ''} ${index === 2 ? 'col-span-2' : ''}`}
            >
              <motion.div
                className={`relative ${getAspectClass(post.aspect)} rounded-xl md:rounded-2xl overflow-hidden cursor-pointer group`}
                onHoverStart={() => setHoveredId(post.id)}
                onHoverEnd={() => setHoveredId(null)}
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                {/* Image */}
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />

                {/* Hover Overlay */}
                <AnimatePresence>
                  {hoveredId === post.id && (
                    <motion.div
                      className="absolute inset-0 bg-sapphire/60 flex flex-col items-center justify-center p-4 md:p-6"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <motion.span
                        className="text-[10px] tracking-[0.15em] text-turquoise uppercase font-medium mb-2"
                        initial={{ y: 10, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.1 }}
                      >
                        {post.category}
                      </motion.span>
                      <motion.h4
                        className="text-sm md:text-base font-medium text-center text-white/90"
                        initial={{ y: 10, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.15 }}
                      >
                        {post.title}
                      </motion.h4>
                      <motion.div
                        className="flex items-center gap-1 mt-3 text-white/50 text-xs"
                        initial={{ y: 10, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.2 }}
                      >
                        <Heart size={12} className="text-red-400 fill-red-400" />
                        {post.likes.toLocaleString()}
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Always-visible subtle category label on mobile */}
                <div className="absolute bottom-0 inset-x-0 p-3 bg-gradient-to-t from-sapphire/60 to-transparent md:hidden">
                  <span className="text-[10px] tracking-wider text-white/70 uppercase">
                    {post.category}
                  </span>
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>

        {/* Follow CTA */}
        <ScrollReveal delay={0.3}>
          <div className="mt-12 md:mt-16 text-center">
            <div className="inline-flex items-center gap-3 glass rounded-full px-6 py-3">
              <Camera size={18} className="text-turquoise" />
              <span className="text-sm text-white/70">
                Follow <span className="text-white font-medium">@solea.official</span> for daily inspiration
              </span>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}

export default JournalTeaser
