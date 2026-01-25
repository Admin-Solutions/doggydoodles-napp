import { useState, useCallback } from 'react'
import { tierOrder } from '../data/sampleData'

export function useTier(initialTier = 'portrait') {
  const [currentTier, setCurrentTier] = useState(initialTier)
  
  const currentTierIndex = tierOrder.indexOf(currentTier)
  
  const hasAccess = useCallback((requiredTier) => {
    const requiredIndex = tierOrder.indexOf(requiredTier)
    return currentTierIndex >= requiredIndex
  }, [currentTierIndex])
  
  const upgradeTo = useCallback((newTier) => {
    const newIndex = tierOrder.indexOf(newTier)
    if (newIndex > currentTierIndex) {
      setCurrentTier(newTier)
      return true
    }
    return false
  }, [currentTierIndex])
  
  const getLimit = useCallback((type) => {
    const limits = {
      sketch: { photos: 5, memories: 3 },
      portrait: { photos: 25, memories: 10 },
      masterpiece: { photos: Infinity, memories: Infinity }
    }
    return limits[currentTier][type]
  }, [currentTier])
  
  return {
    currentTier,
    currentTierIndex,
    hasAccess,
    upgradeTo,
    getLimit,
    setCurrentTier
  }
}
