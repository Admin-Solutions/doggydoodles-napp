import React from 'react'
import { tiers, tierOrder } from '../data/sampleData'

export const UpgradePrompt = ({ feature, requiredTier, onClose, onViewPlans }) => (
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
        padding: '32px 24px',
        maxWidth: '340px',
        width: '100%',
        textAlign: 'center',
        border: '1px solid rgba(148, 163, 184, 0.1)'
      }}
    >
      <div style={{
        width: '72px',
        height: '72px',
        borderRadius: '50%',
        background: `linear-gradient(135deg, ${tiers[requiredTier].color}30, ${tiers[requiredTier].color}10)`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        margin: '0 auto 20px',
        fontSize: '36px',
        border: `2px solid ${tiers[requiredTier].color}40`
      }}>
        {tiers[requiredTier].icon}
      </div>
      <h3 style={{ fontSize: '20px', fontWeight: '700', margin: '0 0 8px 0', color: '#e2e8f0' }}>
        Unlock {feature}
      </h3>
      <p style={{ fontSize: '14px', color: '#94a3b8', margin: '0 0 24px 0', lineHeight: '1.6' }}>
        Upgrade to <span style={{ color: tiers[requiredTier].color, fontWeight: '600' }}>{tiers[requiredTier].name}</span> to access this feature and more premium benefits.
      </p>
      <button
        onClick={onViewPlans}
        style={{
          width: '100%',
          padding: '16px',
          background: `linear-gradient(135deg, ${tiers[requiredTier].color}, ${tiers[requiredTier].color}dd)`,
          border: 'none',
          borderRadius: '14px',
          color: requiredTier === 'masterpiece' ? '#000' : '#fff',
          fontSize: '15px',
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
          padding: '14px',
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

export const TierModal = ({ currentTier, currentTierIndex, onSelect, onClose }) => (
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
        maxWidth: '400px',
        margin: '0 auto',
        padding: '60px 20px 40px'
      }}
    >
      <button
        onClick={onClose}
        style={{
          position: 'fixed',
          top: '16px',
          right: '16px',
          width: '40px',
          height: '40px',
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
        fontSize: '28px', 
        fontWeight: '700', 
        margin: '0 0 8px 0', 
        textAlign: 'center',
        color: '#e2e8f0'
      }}>
        Choose Your Tier
      </h2>
      <p style={{ 
        fontSize: '14px', 
        color: '#64748b', 
        margin: '0 0 32px 0', 
        textAlign: 'center' 
      }}>
        Unlock more features for your pet's digital companion
      </p>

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
              padding: '24px',
              marginBottom: '16px',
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
                width: '52px',
                height: '52px',
                borderRadius: '16px',
                background: `${tier.color}20`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '26px'
              }}>
                {tier.icon}
              </div>
              <div>
                <h3 style={{ fontSize: '18px', fontWeight: '700', margin: 0, color: '#e2e8f0' }}>
                  {tier.name}
                </h3>
                <p style={{ fontSize: '24px', fontWeight: '700', margin: '4px 0 0 0', color: tier.color }}>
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
                  <span style={{ fontSize: '13px', color: '#94a3b8' }}>{feature}</span>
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
                padding: '14px',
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
                fontSize: '14px',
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
)

export const PhotoModal = ({ photo, onClose }) => (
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
      maxWidth: '360px',
      width: '100%',
      border: '1px solid rgba(148, 163, 184, 0.1)'
    }}>
      <div style={{
        aspectRatio: '1',
        background: 'linear-gradient(135deg, #1a1a2e, #0f0f1a)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '100px'
      }}>
        {photo.src ? (
          <img src={photo.src} alt={photo.caption} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        ) : '📷'}
      </div>
      <div style={{ padding: '20px' }}>
        <p style={{ fontSize: '18px', fontWeight: '600', margin: 0, color: '#e2e8f0' }}>{photo.caption}</p>
        <p style={{ fontSize: '14px', color: '#64748b', margin: '8px 0 0 0' }}>{photo.date}</p>
      </div>
    </div>
  </div>
)
