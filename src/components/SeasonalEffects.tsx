import { useState, useEffect, useMemo, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import useSeason from '../hooks/useSeason'

/**
 * SeasonalEffects — Efectos de partículas estacionales:
 * - Winter: Copos de nieve cayendo suavemente
 * - Autumn: Hojas secas ondulando
 * - Spring: Pétalos de sakura flotando
 */

interface Particle {
  id: number
  x: number
  y: number
  size: number
  delay: number
  duration: number
  rotation: number
  rotationSpeed: number
  drift: number
  opacity: number
}

const PARTICLE_COUNT = 25

const Snowflake = ({ p }: { p: Particle }) => (
  <motion.div
    className="absolute rounded-full"
    style={{
      left: `${p.x}%`,
      width: p.size,
      height: p.size,
      background: 'radial-gradient(circle, rgba(255,255,255,0.9) 0%, rgba(200,230,255,0.4) 100%)',
      boxShadow: '0 0 6px rgba(200,230,255,0.5)',
    }}
    initial={{ y: -20, opacity: 0 }}
    animate={{
      y: ['0vh', '105vh'],
      x: [0, p.drift * 30, -p.drift * 20, p.drift * 15],
      opacity: [0, p.opacity, p.opacity, 0],
      rotate: [0, p.rotationSpeed * 360],
    }}
    transition={{
      duration: p.duration,
      delay: p.delay,
      repeat: Infinity,
      ease: 'linear',
    }}
  />
)

const Leaf = ({ p }: { p: Particle }) => {
  const colors = ['#C97B2A', '#A0522D', '#D4A76A', '#8B4513', '#CD853F']
  const color = colors[Math.floor(p.id % colors.length)]

  return (
    <motion.div
      className="absolute"
      style={{
        left: `${p.x}%`,
        width: p.size * 1.5,
        height: p.size,
        background: color,
        borderRadius: '50% 0 50% 0',
        opacity: 0,
        boxShadow: `0 1px 3px rgba(0,0,0,0.2)`,
      }}
      initial={{ y: -20, rotate: 0 }}
      animate={{
        y: ['0vh', '105vh'],
        x: [0, p.drift * 50, -p.drift * 30, p.drift * 40, -p.drift * 20],
        opacity: [0, p.opacity, p.opacity * 0.8, p.opacity, 0],
        rotate: [0, p.rotation + 180, p.rotation + 360, p.rotation + 540],
        scale: [1, 1.1, 0.9, 1],
      }}
      transition={{
        duration: p.duration,
        delay: p.delay,
        repeat: Infinity,
        ease: 'linear',
      }}
    />
  )
}

const SakuraPetal = ({ p }: { p: Particle }) => (
  <motion.div
    className="absolute"
    style={{
      left: `${p.x}%`,
      width: p.size * 1.2,
      height: p.size * 0.8,
      background: 'radial-gradient(ellipse at 30% 30%, #FFB7C5 0%, #FF87A0 50%, #FF6B8A 100%)',
      borderRadius: '50% 0 50% 50%',
      opacity: 0,
      boxShadow: '0 1px 4px rgba(255,107,138,0.3)',
    }}
    initial={{ y: -20, rotate: 0 }}
    animate={{
      y: ['0vh', '105vh'],
      x: [0, p.drift * 40, -p.drift * 25, p.drift * 35],
      opacity: [0, p.opacity, p.opacity * 0.9, p.opacity, 0],
      rotate: [0, p.rotation + 270, p.rotation + 540, p.rotation + 720],
      scale: [0.8, 1, 0.95, 1.05, 0.9],
    }}
    transition={{
      duration: p.duration,
      delay: p.delay,
      repeat: Infinity,
      ease: 'linear',
    }}
  />
)

const SeasonalEffects = () => {
  const season = useSeason()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const particles: Particle[] = useMemo(() => {
    return Array.from({ length: PARTICLE_COUNT }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 6 + 3,
      delay: Math.random() * 8,
      duration: Math.random() * 6 + 8,
      rotation: Math.random() * 360,
      rotationSpeed: Math.random() > 0.5 ? 1 : -1,
      drift: Math.random() * 2 - 1,
      opacity: Math.random() * 0.5 + 0.3,
    }))
  }, [])

  const ParticleComponent = useCallback(
    (p: Particle) => {
      switch (season) {
        case 'winter':
          return <Snowflake p={p} key={p.id} />
        case 'autumn':
          return <Leaf p={p} key={p.id} />
        case 'spring':
          return <SakuraPetal p={p} key={p.id} />
        default:
          return null
      }
    },
    [season]
  )

  // No particles in summer
  if (!mounted || season === 'summer') return null

  return (
    <div className="seasonal-particles">
      <AnimatePresence mode="wait">
        {particles.map((p) => (
          <ParticleComponent key={p.id} {...p} />
        ))}
      </AnimatePresence>
    </div>
  )
}

export default SeasonalEffects
