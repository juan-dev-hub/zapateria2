import { useEffect, useState } from 'react'

/**
 * useScrollDirection — Detecta si el usuario hace scroll hacia abajo
 * para ocultar/mostrar la navbar con animación suave.
 */
export const useScrollDirection = () => {
  const [scrollDir, setScrollDir] = useState<'up' | 'down'>('up')
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    let lastScrollY = window.scrollY
    let ticking = false

    const updateScrollDir = () => {
      const currentScrollY = window.scrollY
      setScrollY(currentScrollY)

      if (Math.abs(currentScrollY - lastScrollY) < 5) {
        ticking = false
        return
      }

      setScrollDir(currentScrollY > lastScrollY ? 'down' : 'up')
      lastScrollY = currentScrollY > 0 ? currentScrollY : 0
      ticking = false
    }

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateScrollDir)
        ticking = true
      }
    }

    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return { scrollDir, scrollY }
}
