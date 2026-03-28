import { motion } from 'framer-motion'
import { Star, ShoppingBag } from 'lucide-react'
import ScrollReveal from './ScrollReveal'

/**
 * BestSellers — Grid de los productos más vendidos:
 * - Cards con efecto glass y hover premium
 * - Rating con estrellas
 * - Animación de entrada escalonada
 */
interface BestSeller {
  id: number
  name: string
  category: string
  price: number
  originalPrice?: number
  rating: number
  reviews: number
  image: string
  badge?: string
}

const bestSellers: BestSeller[] = [
  {
    id: 1,
    name: 'Aero Step Elite',
    category: 'Running',
    price: 289,
    rating: 4.9,
    reviews: 234,
    image: '/images/bestseller-1.webp',
    badge: 'Most Popular',
  },
  {
    id: 2,
    name: 'Midnight Oxford',
    category: 'Formal',
    price: 349,
    originalPrice: 429,
    rating: 4.8,
    reviews: 189,
    image: '/images/bestseller-2.webp',
    badge: 'Sale',
  },
  {
    id: 3,
    name: 'Cloud Walker',
    category: 'Lifestyle',
    price: 245,
    rating: 4.7,
    reviews: 312,
    image: '/images/bestseller-3.webp',
  },
  {
    id: 4,
    name: 'Terra Explorer',
    category: 'Outdoor',
    price: 275,
    rating: 4.9,
    reviews: 156,
    image: '/images/bestseller-4.webp',
    badge: 'New',
  },
  {
    id: 5,
    name: 'Luna Knit',
    category: 'Casual',
    price: 199,
    rating: 4.6,
    reviews: 278,
    image: '/images/bestseller-5.webp',
  },
  {
    id: 6,
    name: 'Velocity Pro',
    category: 'Training',
    price: 259,
    originalPrice: 299,
    rating: 4.8,
    reviews: 201,
    image: '/images/bestseller-6.webp',
    badge: 'Sale',
  },
]

const StarRating = ({ rating }: { rating: number }) => (
  <div className="flex items-center gap-0.5">
    {[1, 2, 3, 4, 5].map((star) => (
      <Star
        key={star}
        size={12}
        className={
          star <= Math.floor(rating)
            ? 'text-gold fill-gold'
            : star - 0.5 <= rating
            ? 'text-gold fill-gold/50'
            : 'text-white/20'
        }
      />
    ))}
  </div>
)

const BestSellers = () => {
  return (
    <section id="bestsellers" className="relative py-20 md:py-32">
      {/* Divider */}
      <div className="section-divider mb-20 md:mb-32" />

      {/* Background orbs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(22,194,213,0.03) 0%, transparent 70%)',
          }}
        />
        <div
          className="absolute -bottom-40 -left-40 w-[400px] h-[400px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(201,169,110,0.03) 0%, transparent 70%)',
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12 md:mb-16">
            <div>
              <span className="text-xs tracking-[0.2em] text-turquoise/70 uppercase font-medium">
                Customer Favorites
              </span>
              <h2 className="text-3xl md:text-5xl font-light tracking-tight mt-2">
                Best{' '}
                <span className="font-serif italic text-transparent bg-clip-text bg-gradient-to-r from-gold to-white">
                  Sellers
                </span>
              </h2>
            </div>
            <a
              href="#featured"
              className="text-sm text-turquoise/70 hover:text-turquoise transition-colors flex items-center gap-1"
            >
              View all products →
            </a>
          </div>
        </ScrollReveal>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {bestSellers.map((product, index) => (
            <ScrollReveal key={product.id} variant="scale" delay={index * 0.08}>
              <motion.div
                className="glass-card rounded-2xl overflow-hidden group"
                whileHover={{ y: -8 }}
                transition={{ duration: 0.3 }}
              >
                {/* Image Container */}
                <div className="relative aspect-[4/3] overflow-hidden img-placeholder">
                  <motion.img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                    loading="lazy"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
                  />

                  {/* Badge */}
                  {product.badge && (
                    <div className="absolute top-3 left-3">
                      <span
                        className={`text-[10px] tracking-wider uppercase font-semibold px-3 py-1 rounded-full ${
                          product.badge === 'Sale'
                            ? 'bg-red-500/80 text-white'
                            : product.badge === 'New'
                            ? 'bg-turquoise/80 text-white'
                            : 'bg-gold/80 text-sapphire-dark'
                        }`}
                      >
                        {product.badge}
                      </span>
                    </div>
                  )}

                  {/* Quick Add Button */}
                  <motion.button
                    className="absolute bottom-3 right-3 w-10 h-10 rounded-full bg-white/90 text-sapphire flex items-center justify-center opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 hover:bg-turquoise hover:text-white"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <ShoppingBag size={16} />
                  </motion.button>
                </div>

                {/* Product Info */}
                <div className="p-4 md:p-5">
                  <span className="text-[10px] tracking-[0.15em] text-white/40 uppercase font-medium">
                    {product.category}
                  </span>
                  <h3 className="text-base md:text-lg font-medium mt-1 text-white/90">
                    {product.name}
                  </h3>
                  <div className="flex items-center gap-2 mt-2">
                    <StarRating rating={product.rating} />
                    <span className="text-[11px] text-white/30">
                      ({product.reviews})
                    </span>
                  </div>
                  <div className="flex items-center gap-2 mt-3">
                    <span className="text-lg font-light text-turquoise">
                      ${product.price}
                    </span>
                    {product.originalPrice && (
                      <span className="text-sm text-white/30 line-through">
                        ${product.originalPrice}
                      </span>
                    )}
                  </div>
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default BestSellers
