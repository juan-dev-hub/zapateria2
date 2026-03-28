import Navbar from './components/Navbar'
import Hero from './components/Hero'
import FeaturedProducts from './components/FeaturedProducts'
import SeasonalCollections from './components/SeasonalCollections'
import BestSellers from './components/BestSellers'
import Testimonials from './components/Testimonials'
import BrandStory from './components/BrandStory'
import JournalTeaser from './components/JournalTeaser'
import StoreLocation from './components/StoreLocation'
import Footer from './components/Footer'
import SeasonalEffects from './components/SeasonalEffects'

/**
 * SOLEA Premium — Landing Page
 * 
 * Estilo: Frutiger Aero + Apple Premium
 * Tecnología: React + Vite + TypeScript + Tailwind CSS + Framer Motion
 * Paleta: Azul Zafiro (#0A2540), Turquesa (#16C2D5), Blancos translúcidos
 * 
 * Secciones:
 * 1. Navbar — Fija con backdrop blur y logo personalizado
 * 2. Hero — Impactante con imagen/video
 * 3. Featured Products — Carrusel animado con carousel-*.webp
 * 4. Seasonal Collections — Grid asimétrico
 * 5. Best Sellers — Productos más vendidos
 * 6. Testimonials — Tarjetas de comentarios con avatares
 * 7. Brand Story — Historia con parallax
 * 8. Instagram / Journal — Grid masonry
 * 9. Store Location — Mapa del local con info de contacto
 * 10. Footer — Completo con newsletter y logo
 */
function App() {
  return (
    <div className="relative min-h-screen bg-sapphire text-white overflow-x-hidden">
      {/* Efectos estacionales (nieve/hojas/pétalos) */}
      <SeasonalEffects />

      {/* Frutiger Aero — Fondo con gradientes orb */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div
          className="absolute top-1/4 left-0 w-[800px] h-[800px] rounded-full opacity-30"
          style={{
            background: 'radial-gradient(circle, rgba(22,194,213,0.03) 0%, transparent 70%)',
            filter: 'blur(60px)',
          }}
        />
        <div
          className="absolute bottom-1/4 right-0 w-[600px] h-[600px] rounded-full opacity-30"
          style={{
            background: 'radial-gradient(circle, rgba(201,169,110,0.02) 0%, transparent 70%)',
            filter: 'blur(60px)',
          }}
        />
      </div>

      {/* Contenido principal */}
      <div className="relative z-10">
        <Navbar />
        <main>
          <Hero />
          <FeaturedProducts />
          <SeasonalCollections />
          <BestSellers />
          <Testimonials />
          <BrandStory />
          <JournalTeaser />
          <StoreLocation />
        </main>
        <Footer />
      </div>
    </div>
  )
}

export default App
