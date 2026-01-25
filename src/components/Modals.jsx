import React, { useState, useRef } from 'react'
import { tiers, tierOrder } from '../data/sampleData'

export const UpgradePrompt = ({ feature, requiredTier, onClose, onViewPlans, isDesktop = false }) => (
  <div
    onClick={onClose}
    style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'rgba(0, 0, 0, 0.9)',
      backdropFilter: 'blur(20px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 200,
      padding: '20px',
      animation: 'fadeIn 0.3s ease'
    }}
  >
    <div
      onClick={e => e.stopPropagation()}
      style={{
        background: 'linear-gradient(145deg, #1e293b 0%, #0f172a 100%)',
        borderRadius: '28px',
        padding: isDesktop ? '40px 32px' : '32px 24px',
        maxWidth: isDesktop ? '440px' : '340px',
        width: '100%',
        textAlign: 'center',
        border: '1px solid rgba(148, 163, 184, 0.1)'
      }}
    >
      <div style={{
        width: isDesktop ? '80px' : '72px',
        height: isDesktop ? '80px' : '72px',
        borderRadius: '50%',
        background: `linear-gradient(135deg, ${tiers[requiredTier].color}30, ${tiers[requiredTier].color}10)`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        margin: '0 auto 20px',
        fontSize: isDesktop ? '40px' : '36px',
        border: `2px solid ${tiers[requiredTier].color}40`
      }}>
        {tiers[requiredTier].icon}
      </div>
      <h3 style={{ fontSize: isDesktop ? '22px' : '20px', fontWeight: '700', margin: '0 0 8px 0', color: '#e2e8f0' }}>
        Unlock {feature}
      </h3>
      <p style={{ fontSize: isDesktop ? '15px' : '14px', color: '#94a3b8', margin: '0 0 24px 0', lineHeight: '1.6' }}>
        Upgrade to <span style={{ color: tiers[requiredTier].color, fontWeight: '600' }}>{tiers[requiredTier].name}</span> to access this feature and more premium benefits.
      </p>
      <button
        onClick={onViewPlans}
        style={{
          width: '100%',
          padding: isDesktop ? '18px' : '16px',
          background: `linear-gradient(135deg, ${tiers[requiredTier].color}, ${tiers[requiredTier].color}dd)`,
          border: 'none',
          borderRadius: '14px',
          color: requiredTier === 'masterpiece' ? '#000' : '#fff',
          fontSize: isDesktop ? '16px' : '15px',
          fontWeight: '700',
          cursor: 'pointer',
          fontFamily: 'inherit',
          marginBottom: '12px'
        }}
      >
        View Plans — ${tiers[requiredTier].price}
      </button>
      <button
        onClick={onClose}
        style={{
          width: '100%',
          padding: isDesktop ? '16px' : '14px',
          background: 'transparent',
          border: '1px solid rgba(148, 163, 184, 0.2)',
          borderRadius: '14px',
          color: '#64748b',
          fontSize: '14px',
          fontWeight: '600',
          cursor: 'pointer',
          fontFamily: 'inherit'
        }}
      >
        Maybe Later
      </button>
    </div>
  </div>
)

export const TierModal = ({ currentTier, currentTierIndex, onSelect, onClose, isDesktop = false }) => (
  <div
    onClick={onClose}
    style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'rgba(0, 0, 0, 0.95)',
      backdropFilter: 'blur(20px)',
      zIndex: 300,
      overflowY: 'auto',
      animation: 'fadeIn 0.3s ease'
    }}
  >
    <div
      onClick={e => e.stopPropagation()}
      style={{
        maxWidth: isDesktop ? '600px' : '400px',
        margin: '0 auto',
        padding: isDesktop ? '40px 32px' : '60px 20px 40px'
      }}
    >
      <button
        onClick={onClose}
        style={{
          position: 'fixed',
          top: '16px',
          right: '16px',
          width: isDesktop ? '44px' : '40px',
          height: isDesktop ? '44px' : '40px',
          borderRadius: '50%',
          background: 'rgba(30, 41, 59, 0.8)',
          border: '1px solid rgba(148, 163, 184, 0.1)',
          color: '#94a3b8',
          fontSize: '20px',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        ×
      </button>

      <h2 style={{
        fontSize: isDesktop ? '32px' : '28px',
        fontWeight: '700',
        margin: '0 0 8px 0',
        textAlign: 'center',
        color: '#e2e8f0'
      }}>
        Choose Your Tier
      </h2>
      <p style={{
        fontSize: isDesktop ? '15px' : '14px',
        color: '#64748b',
        margin: '0 0 32px 0',
        textAlign: 'center'
      }}>
        Unlock more features for your pet's digital companion
      </p>

      <div style={{
        display: isDesktop ? 'grid' : 'block',
        gridTemplateColumns: isDesktop ? '1fr' : 'none',
        gap: '16px'
      }}>
        {tierOrder.map((tierId, index) => {
          const tier = tiers[tierId]
          const isCurrentTier = currentTier === tierId
          const isUpgrade = index > currentTierIndex

          return (
            <div
              key={tierId}
              style={{
                background: isCurrentTier
                  ? `linear-gradient(145deg, ${tier.color}15, ${tier.color}08)`
                  : 'linear-gradient(145deg, #1e293b 0%, #0f172a 100%)',
                borderRadius: '24px',
                padding: isDesktop ? '28px' : '24px',
                marginBottom: isDesktop ? 0 : '16px',
                border: isCurrentTier
                  ? `2px solid ${tier.color}50`
                  : '1px solid rgba(148, 163, 184, 0.08)',
                position: 'relative',
                overflow: 'hidden'
              }}
            >
              {tier.popular && (
                <div style={{
                  position: 'absolute',
                  top: '16px',
                  right: '16px',
                  background: tier.color,
                  color: '#fff',
                  padding: '4px 12px',
                  borderRadius: '100px',
                  fontSize: '10px',
                  fontWeight: '700',
                  letterSpacing: '0.5px'
                }}>
                  POPULAR
                </div>
              )}

              <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '16px' }}>
                <div style={{
                  width: isDesktop ? '56px' : '52px',
                  height: isDesktop ? '56px' : '52px',
                  borderRadius: '16px',
                  background: `${tier.color}20`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: isDesktop ? '28px' : '26px'
                }}>
                  {tier.icon}
                </div>
                <div>
                  <h3 style={{ fontSize: isDesktop ? '20px' : '18px', fontWeight: '700', margin: 0, color: '#e2e8f0' }}>
                    {tier.name}
                  </h3>
                  <p style={{ fontSize: isDesktop ? '26px' : '24px', fontWeight: '700', margin: '4px 0 0 0', color: tier.color }}>
                    ${tier.price}
                  </p>
                </div>
              </div>

              <div style={{ marginBottom: '20px' }}>
                {tier.features.map((feature, i) => (
                  <div key={i} style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    padding: '8px 0',
                    borderBottom: i < tier.features.length - 1 ? '1px solid rgba(148, 163, 184, 0.06)' : 'none'
                  }}>
                    <div style={{
                      width: '18px',
                      height: '18px',
                      borderRadius: '50%',
                      background: `${tier.color}30`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      <span style={{ color: tier.color, fontSize: '11px' }}>✓</span>
                    </div>
                    <span style={{ fontSize: isDesktop ? '14px' : '13px', color: '#94a3b8' }}>{feature}</span>
                  </div>
                ))}
              </div>

              <button
                onClick={() => {
                  if (isUpgrade) {
                    onSelect(tierId)
                  }
                  onClose()
                }}
                style={{
                  width: '100%',
                  padding: isDesktop ? '16px' : '14px',
                  background: isCurrentTier
                    ? 'transparent'
                    : isUpgrade
                      ? `linear-gradient(135deg, ${tier.color}, ${tier.color}dd)`
                      : 'rgba(148, 163, 184, 0.1)',
                  border: isCurrentTier ? `1px solid ${tier.color}50` : 'none',
                  borderRadius: '12px',
                  color: isCurrentTier
                    ? tier.color
                    : isUpgrade
                      ? (tierId === 'masterpiece' ? '#000' : '#fff')
                      : '#64748b',
                  fontSize: isDesktop ? '15px' : '14px',
                  fontWeight: '700',
                  cursor: isCurrentTier ? 'default' : 'pointer',
                  fontFamily: 'inherit'
                }}
              >
                {isCurrentTier ? 'Current Plan' : isUpgrade ? 'Upgrade Now' : 'Included'}
              </button>
            </div>
          )
        })}
      </div>
    </div>
  </div>
)

export const PhotoModal = ({ photo, onClose, isDesktop = false }) => (
  <div
    onClick={onClose}
    style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'rgba(0, 0, 0, 0.95)',
      backdropFilter: 'blur(20px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 100,
      padding: '20px',
      animation: 'fadeIn 0.3s ease'
    }}
  >
    <div style={{
      background: '#12121a',
      borderRadius: '24px',
      overflow: 'hidden',
      maxWidth: isDesktop ? '500px' : '360px',
      width: '100%',
      border: '1px solid rgba(148, 163, 184, 0.1)'
    }}>
      <div style={{
        aspectRatio: '1',
        background: 'linear-gradient(135deg, #1a1a2e, #0f0f1a)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: isDesktop ? '120px' : '100px'
      }}>
        {photo.src ? (
          <img src={photo.src} alt={photo.caption} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        ) : '📷'}
      </div>
      <div style={{ padding: isDesktop ? '24px' : '20px' }}>
        <p style={{ fontSize: isDesktop ? '20px' : '18px', fontWeight: '600', margin: 0, color: '#e2e8f0' }}>{photo.caption}</p>
        <p style={{ fontSize: isDesktop ? '15px' : '14px', color: '#64748b', margin: '8px 0 0 0' }}>{photo.date}</p>
      </div>
    </div>
  </div>
)

export const MemoryModal = ({ memoryIndex, memories, onClose, onNavigate, isDesktop = false }) => {
  const touchStartY = useRef(null)
  const [swipeOffset, setSwipeOffset] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)

  const memory = memories[memoryIndex]
  const hasNext = memoryIndex < memories.length - 1
  const hasPrev = memoryIndex > 0

  const handleTouchStart = (e) => {
    touchStartY.current = e.touches[0].clientY
  }

  const handleTouchMove = (e) => {
    if (touchStartY.current === null || isAnimating) return
    const currentY = e.touches[0].clientY
    const diff = currentY - touchStartY.current
    setSwipeOffset(diff * 0.5)
  }

  const handleTouchEnd = () => {
    if (touchStartY.current === null || isAnimating) return

    const threshold = 80

    if (swipeOffset < -threshold && hasNext) {
      setIsAnimating(true)
      setSwipeOffset(-200)
      setTimeout(() => {
        onNavigate(memoryIndex + 1)
        setSwipeOffset(0)
        setIsAnimating(false)
      }, 200)
    } else if (swipeOffset > threshold && hasPrev) {
      setIsAnimating(true)
      setSwipeOffset(200)
      setTimeout(() => {
        onNavigate(memoryIndex - 1)
        setSwipeOffset(0)
        setIsAnimating(false)
      }, 200)
    } else {
      setSwipeOffset(0)
    }

    touchStartY.current = null
  }

  const handleWheel = (e) => {
    if (isAnimating) return

    if (e.deltaY > 50 && hasNext) {
      setIsAnimating(true)
      setSwipeOffset(-200)
      setTimeout(() => {
        onNavigate(memoryIndex + 1)
        setSwipeOffset(0)
        setIsAnimating(false)
      }, 200)
    } else if (e.deltaY < -50 && hasPrev) {
      setIsAnimating(true)
      setSwipeOffset(200)
      setTimeout(() => {
        onNavigate(memoryIndex - 1)
        setSwipeOffset(0)
        setIsAnimating(false)
      }, 200)
    }
  }

  return (
    <div
      onClick={onClose}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      onWheel={handleWheel}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'rgba(0, 0, 0, 0.95)',
        backdropFilter: 'blur(20px)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 100,
        padding: '20px',
        animation: 'fadeIn 0.3s ease',
        overflow: 'hidden',
        touchAction: 'none'
      }}
    >
      {/* Close button */}
      <button
        onClick={onClose}
        style={{
          position: 'absolute',
          top: '16px',
          right: '16px',
          width: '44px',
          height: '44px',
          borderRadius: '50%',
          background: 'rgba(30, 41, 59, 0.8)',
          border: '1px solid rgba(148, 163, 184, 0.1)',
          color: '#94a3b8',
          fontSize: '24px',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 10
        }}
      >
        ×
      </button>

      {/* Navigation hint */}
      <div style={{
        position: 'absolute',
        top: '20px',
        left: '50%',
        transform: 'translateX(-50%)',
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        color: '#64748b',
        fontSize: '12px'
      }}>
        <span>{memoryIndex + 1} / {memories.length}</span>
        <span style={{ opacity: 0.5 }}>• Swipe to navigate</span>
      </div>

      {/* Memory card */}
      <div
        onClick={e => e.stopPropagation()}
        style={{
          background: 'linear-gradient(145deg, #1e293b 0%, #0f172a 100%)',
          borderRadius: '28px',
          padding: isDesktop ? '40px' : '32px',
          maxWidth: isDesktop ? '500px' : '360px',
          width: '100%',
          border: '1px solid rgba(148, 163, 184, 0.1)',
          transform: `translateY(${swipeOffset}px)`,
          transition: isAnimating ? 'transform 0.2s ease-out, opacity 0.2s ease-out' : 'none',
          opacity: isAnimating ? 0.5 : 1
        }}
      >
        {/* Emoji */}
        <div style={{
          width: '80px',
          height: '80px',
          borderRadius: '24px',
          background: 'linear-gradient(135deg, rgba(96, 165, 250, 0.2), rgba(139, 92, 246, 0.2))',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '40px',
          margin: '0 auto 24px',
          border: '1px solid rgba(96, 165, 250, 0.2)'
        }}>
          {memory.emoji}
        </div>

        {/* Date */}
        <p style={{
          fontSize: '13px',
          color: '#64748b',
          margin: '0 0 8px 0',
          fontWeight: '500',
          textAlign: 'center'
        }}>
          {memory.date}
        </p>

        {/* Title */}
        <h3 style={{
          fontSize: isDesktop ? '24px' : '20px',
          fontWeight: '700',
          margin: '0 0 16px 0',
          color: '#e2e8f0',
          textAlign: 'center'
        }}>
          {memory.title}
        </h3>

        {/* Description */}
        <p style={{
          fontSize: isDesktop ? '16px' : '15px',
          color: '#94a3b8',
          margin: 0,
          lineHeight: '1.7',
          textAlign: 'center'
        }}>
          {memory.description}
        </p>
      </div>

      {/* Navigation arrows for desktop */}
      {isDesktop && (
        <>
          {hasPrev && (
            <button
              onClick={(e) => {
                e.stopPropagation()
                onNavigate(memoryIndex - 1)
              }}
              style={{
                position: 'absolute',
                top: '50%',
                left: '20px',
                transform: 'translateY(-50%) rotate(90deg)',
                width: '48px',
                height: '48px',
                borderRadius: '50%',
                background: 'rgba(30, 41, 59, 0.8)',
                border: '1px solid rgba(148, 163, 184, 0.1)',
                color: '#94a3b8',
                fontSize: '20px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              ▲
            </button>
          )}
          {hasNext && (
            <button
              onClick={(e) => {
                e.stopPropagation()
                onNavigate(memoryIndex + 1)
              }}
              style={{
                position: 'absolute',
                top: '50%',
                right: '20px',
                transform: 'translateY(-50%) rotate(90deg)',
                width: '48px',
                height: '48px',
                borderRadius: '50%',
                background: 'rgba(30, 41, 59, 0.8)',
                border: '1px solid rgba(148, 163, 184, 0.1)',
                color: '#94a3b8',
                fontSize: '20px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              ▼
            </button>
          )}
        </>
      )}

      {/* Swipe indicators */}
      <div style={{
        position: 'absolute',
        bottom: '30px',
        display: 'flex',
        gap: '8px'
      }}>
        {memories.map((_, i) => (
          <div
            key={i}
            style={{
              width: i === memoryIndex ? '24px' : '8px',
              height: '8px',
              borderRadius: '4px',
              background: i === memoryIndex ? '#60a5fa' : 'rgba(148, 163, 184, 0.3)',
              transition: 'all 0.2s ease'
            }}
          />
        ))}
      </div>
    </div>
  )
}
