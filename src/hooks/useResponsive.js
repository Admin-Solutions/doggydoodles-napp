import { useState, useEffect } from 'react'

const BREAKPOINTS = {
  mobile: 768,
  tablet: 1024,
  desktop: 1024,
}

export const useResponsive = () => {
  const [viewport, setViewport] = useState(() => {
    if (typeof window === 'undefined') {
      return { width: 0, height: 0 }
    }
    return { width: window.innerWidth, height: window.innerHeight }
  })

  useEffect(() => {
    const handleResize = () => {
      setViewport({
        width: window.innerWidth,
        height: window.innerHeight
      })
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return {
    viewport,
    isMobile: viewport.width < BREAKPOINTS.mobile,
    isTablet: viewport.width >= BREAKPOINTS.mobile && viewport.width < BREAKPOINTS.tablet,
    isDesktop: viewport.width >= BREAKPOINTS.desktop,
    breakpoints: BREAKPOINTS,
  }
}

export default useResponsive
