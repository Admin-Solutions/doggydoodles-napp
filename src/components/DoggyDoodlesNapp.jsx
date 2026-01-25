import React, { useState } from 'react'
import { TabIcon, LockIcon, ChevronIcon, tabIcons } from './Icons'
import { UpgradePrompt, TierModal, PhotoModal } from './Modals'
import { useTier } from '../hooks/useTier'
import { globalStyles } from '../styles/theme'
import { 
  tiers, 
  samplePetData as petData,
  sampleMedicalRecords as medicalRecords,
  sampleVaccinations as vaccinations,
  samplePhotos as photos,
  sampleMemories as memories,
  sampleEmergencyInfo as emergencyInfo
} from '../data/sampleData'

const DoggyDoodlesNapp = () => {
  const [activeTab, setActiveTab] = useState('portrait')
  const [selectedPhoto, setSelectedPhoto] = useState(null)
  const [showVideo, setShowVideo] = useState(false)
  const [expandedRecord, setExpandedRecord] = useState(null)
  const [showTierModal, setShowTierModal] = useState(false)
  const [showUpgradePrompt, setShowUpgradePrompt] = useState(null)

  const { currentTier, currentTierIndex, hasAccess, setCurrentTier, getLimit } = useTier('portrait')

  const tabs = [
    { id: 'portrait', label: 'Portrait', icon: tabIcons.portrait },
    { id: 'profile', label: 'Profile', icon: tabIcons.profile },
    { id: 'health', label: 'Health', icon: tabIcons.health, requiredTier: 'masterpiece' },
    { id: 'gallery', label: 'Photos', icon: tabIcons.gallery },
    { id: 'memories', label: 'Memories', icon: tabIcons.memories },
  ]

  const handleTabClick = (tab) => {
    if (tab.requiredTier && !hasAccess(tab.requiredTier)) {
      setShowUpgradePrompt({ feature: tab.label, requiredTier: tab.requiredTier })
    } else {
      setActiveTab(tab.id)
    }
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: '#0a0a0f',
      fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Segoe UI', sans-serif",
      color: '#f1f5f9',
      position: 'relative',
      maxWidth: '430px',
      margin: '0 auto',
      overflow: 'hidden'
    }}>
      <style>{globalStyles}</style>

      {/* Ambient glow */}
      <div style={{
        position: 'fixed',
        top: '-20%',
        left: '-20%',
        width: '60%',
        height: '40%',
        background: 'radial-gradient(circle, rgba(59, 130, 246, 0.08) 0%, transparent 70%)',
        pointerEvents: 'none',
        zIndex: 0
      }} />
      <div style={{
        position: 'fixed',
        bottom: '10%',
        right: '-20%',
        width: '50%',
        height: '30%',
        background: 'radial-gradient(circle, rgba(139, 92, 246, 0.06) 0%, transparent 70%)',
        pointerEvents: 'none',
        zIndex: 0
      }} />

      {/* Status Bar */}
      <div style={{ height: '48px' }} />

      {/* Header */}
      <header style={{
        padding: '0 20px 16px',
        position: 'relative',
        zIndex: 10
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
              <p style={{
                fontSize: '13px',
                color: '#64748b',
                margin: 0,
                fontWeight: '500',
                letterSpacing: '0.5px'
              }}>
                DOGGYDOODLES
              </p>
              {/* Tier Badge */}
              <button
                onClick={() => setShowTierModal(true)}
                style={{
                  background: `${tiers[currentTier].color}20`,
                  border: `1px solid ${tiers[currentTier].color}40`,
                  borderRadius: '100px',
                  padding: '3px 10px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  cursor: 'pointer'
                }}
              >
                <span style={{ fontSize: '10px' }}>{tiers[currentTier].icon}</span>
                <span style={{ 
                  fontSize: '10px', 
                  fontWeight: '700', 
                  color: tiers[currentTier].color,
                  letterSpacing: '0.5px'
                }}>
                  {tiers[currentTier].name.toUpperCase()}
                </span>
              </button>
            </div>
            <h1 style={{
              fontSize: '28px',
              fontWeight: '700',
              margin: 0,
              background: 'linear-gradient(135deg, #f1f5f9 0%, #94a3b8 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>
              {petData.name}
            </h1>
          </div>
          <div style={{
            width: '44px',
            height: '44px',
            borderRadius: '50%',
            background: 'linear-gradient(145deg, #1e293b, #0f172a)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            border: '1px solid rgba(148, 163, 184, 0.1)'
          }}>
            <span style={{ fontSize: '22px' }}>🐕</span>
          </div>
        </div>
      </header>

      {/* Content */}
      <main style={{
        padding: '0 16px 120px',
        position: 'relative',
        zIndex: 10,
        minHeight: 'calc(100vh - 180px)'
      }}>

        {/* Portrait Tab */}
        {activeTab === 'portrait' && (
          <div style={{ animation: 'fadeIn 0.4s ease' }}>
            {/* Main Artwork Card */}
            <div style={{
              background: 'linear-gradient(145deg, #12121a 0%, #0d0d14 100%)',
              borderRadius: '24px',
              padding: '3px',
              marginBottom: '16px',
              border: '1px solid rgba(148, 163, 184, 0.08)'
            }}>
              <div style={{
                borderRadius: '22px',
                overflow: 'hidden',
                position: 'relative'
              }}>
                <div style={{
                  aspectRatio: '4/5',
                  background: 'linear-gradient(180deg, #1a1a2e 0%, #16162a 50%, #0f0f1a 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  position: 'relative'
                }}>
                  <div style={{ textAlign: 'center', position: 'relative', zIndex: 2 }}>
                    <div style={{
                      fontSize: '100px',
                      marginBottom: '16px',
                      filter: 'drop-shadow(0 0 30px rgba(96, 165, 250, 0.3))'
                    }}>🐕</div>
                    <p style={{ color: '#64748b', fontSize: '14px', margin: 0, fontWeight: '500' }}>
                      Original Watercolor
                    </p>
                  </div>
                  
                  <div style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    height: '120px',
                    background: 'linear-gradient(transparent, rgba(10, 10, 15, 0.9))',
                    pointerEvents: 'none'
                  }} />
                </div>

                {/* NFT + Tier Badge */}
                <div style={{
                  position: 'absolute',
                  top: '16px',
                  right: '16px',
                  display: 'flex',
                  gap: '8px'
                }}>
                  <div style={{
                    background: 'rgba(15, 23, 42, 0.8)',
                    backdropFilter: 'blur(12px)',
                    padding: '8px 14px',
                    borderRadius: '100px',
                    border: `1px solid ${tiers[currentTier].color}40`,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px'
                  }}>
                    <span style={{ fontSize: '12px' }}>{tiers[currentTier].icon}</span>
                    <span style={{ fontSize: '12px', fontWeight: '600', color: tiers[currentTier].color }}>
                      {tiers[currentTier].name}
                    </span>
                  </div>
                </div>

                <div style={{
                  position: 'absolute',
                  bottom: '16px',
                  left: '16px',
                  right: '16px'
                }}>
                  <p style={{ fontSize: '12px', color: '#64748b', margin: '0 0 4px 0' }}>Artist</p>
                  <p style={{ fontSize: '16px', fontWeight: '600', margin: 0, color: '#e2e8f0' }}>{petData.artist}</p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div style={{ display: 'flex', gap: '12px', marginBottom: '16px' }}>
              <button
                onClick={() => setShowVideo(false)}
                className="card"
                style={{
                  flex: 1,
                  padding: '16px',
                  background: !showVideo 
                    ? 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)'
                    : 'linear-gradient(145deg, #1e293b 0%, #0f172a 100%)',
                  border: !showVideo ? 'none' : '1px solid rgba(148, 163, 184, 0.1)',
                  borderRadius: '16px',
                  color: '#fff',
                  fontSize: '14px',
                  fontWeight: '600',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  fontFamily: 'inherit'
                }}
              >
                🖼️ Portrait
              </button>
              <button
                onClick={() => {
                  if (hasAccess('portrait')) {
                    setShowVideo(true)
                  } else {
                    setShowUpgradePrompt({ feature: 'Timelapse Video', requiredTier: 'portrait' })
                  }
                }}
                className="card"
                style={{
                  flex: 1,
                  padding: '16px',
                  background: showVideo 
                    ? 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)'
                    : 'linear-gradient(145deg, #1e293b 0%, #0f172a 100%)',
                  border: showVideo ? 'none' : '1px solid rgba(148, 163, 184, 0.1)',
                  borderRadius: '16px',
                  color: '#fff',
                  fontSize: '14px',
                  fontWeight: '600',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  fontFamily: 'inherit',
                  position: 'relative'
                }}
              >
                ▶️ Timelapse
                {!hasAccess('portrait') && (
                  <div style={{
                    position: 'absolute',
                    top: '-6px',
                    right: '-6px',
                    background: '#f59e0b',
                    borderRadius: '50%',
                    width: '20px',
                    height: '20px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <LockIcon />
                  </div>
                )}
              </button>
            </div>

            {/* Video Player */}
            {showVideo && hasAccess('portrait') && (
              <div style={{
                background: '#000',
                borderRadius: '20px',
                aspectRatio: '16/9',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '16px',
                border: '1px solid rgba(148, 163, 184, 0.1)',
                position: 'relative'
              }}>
                <div style={{
                  width: '64px',
                  height: '64px',
                  borderRadius: '50%',
                  background: 'rgba(255,255,255,0.1)',
                  backdropFilter: 'blur(8px)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <div style={{
                    width: 0,
                    height: 0,
                    borderTop: '12px solid transparent',
                    borderBottom: '12px solid transparent',
                    borderLeft: '20px solid white',
                    marginLeft: '4px'
                  }} />
                </div>
                <div style={{
                  position: 'absolute',
                  bottom: '16px',
                  left: '16px'
                }}>
                  <span style={{ fontSize: '12px', color: '#94a3b8' }}>3:24</span>
                </div>
              </div>
            )}

            {/* Certificate */}
            <div style={{
              background: 'linear-gradient(145deg, #1e293b 0%, #0f172a 100%)',
              borderRadius: '20px',
              padding: '20px',
              border: '1px solid rgba(148, 163, 184, 0.1)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                <div style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '12px',
                  background: 'linear-gradient(135deg, rgba(96, 165, 250, 0.2), rgba(139, 92, 246, 0.2))',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <span style={{ fontSize: '20px' }}>✨</span>
                </div>
                <div>
                  <p style={{ fontSize: '14px', fontWeight: '600', margin: 0, color: '#e2e8f0' }}>Certificate of Authenticity</p>
                  <p style={{ fontSize: '12px', color: '#64748b', margin: '2px 0 0 0' }}>Verified Original</p>
                </div>
              </div>
              <div style={{
                background: 'rgba(10, 10, 15, 0.5)',
                borderRadius: '12px',
                padding: '14px',
                display: 'flex',
                justifyContent: 'space-between'
              }}>
                <div>
                  <p style={{ fontSize: '11px', color: '#64748b', margin: '0 0 4px 0' }}>Token ID</p>
                  <p style={{ fontSize: '13px', fontWeight: '600', margin: 0, fontFamily: 'monospace', color: '#94a3b8' }}>{petData.tokenId}</p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <p style={{ fontSize: '11px', color: '#64748b', margin: '0 0 4px 0' }}>Tier</p>
                  <p style={{ fontSize: '13px', fontWeight: '600', margin: 0, color: tiers[currentTier].color }}>
                    {tiers[currentTier].icon} {tiers[currentTier].name}
                  </p>
                </div>
              </div>
            </div>

            {/* Upgrade Banner */}
            {currentTier !== 'masterpiece' && (
              <div 
                onClick={() => setShowTierModal(true)}
                style={{
                  marginTop: '16px',
                  background: 'linear-gradient(135deg, rgba(245, 158, 11, 0.15), rgba(245, 158, 11, 0.05))',
                  borderRadius: '16px',
                  padding: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '14px',
                  cursor: 'pointer',
                  border: '1px solid rgba(245, 158, 11, 0.2)'
                }}
              >
                <div style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '12px',
                  background: 'rgba(245, 158, 11, 0.2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '22px'
                }}>
                  👑
                </div>
                <div style={{ flex: 1 }}>
                  <p style={{ fontSize: '14px', fontWeight: '600', margin: 0, color: '#f59e0b' }}>Upgrade to Masterpiece</p>
                  <p style={{ fontSize: '12px', color: '#94a3b8', margin: '2px 0 0 0' }}>Unlock health records, unlimited photos & more</p>
                </div>
                <ChevronIcon color="#f59e0b" />
              </div>
            )}
          </div>
        )}

        {/* Profile Tab */}
        {activeTab === 'profile' && (
          <div style={{ animation: 'fadeIn 0.4s ease' }}>
            {/* Bio Card */}
            <div style={{
              background: 'linear-gradient(145deg, #1e293b 0%, #0f172a 100%)',
              borderRadius: '24px',
              padding: '24px',
              marginBottom: '16px',
              border: '1px solid rgba(148, 163, 184, 0.08)',
              textAlign: 'center'
            }}>
              <p style={{
                fontSize: '15px',
                color: '#94a3b8',
                lineHeight: '1.7',
                margin: 0,
                fontStyle: 'italic'
              }}>
                "{petData.bio}"
              </p>
            </div>

            {/* Quick Stats */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: '10px',
              marginBottom: '16px'
            }}>
              {[
                { label: 'Age', value: petData.age },
                { label: 'Weight', value: petData.weight },
                { label: 'Sex', value: petData.sex },
                { label: 'Color', value: petData.color },
              ].map((stat, i) => (
                <div key={i} style={{
                  background: 'linear-gradient(145deg, #1e293b 0%, #0f172a 100%)',
                  borderRadius: '16px',
                  padding: '14px 10px',
                  textAlign: 'center',
                  border: '1px solid rgba(148, 163, 184, 0.08)'
                }}>
                  <p style={{ fontSize: '15px', fontWeight: '700', margin: '0 0 4px 0', color: '#e2e8f0' }}>{stat.value}</p>
                  <p style={{ fontSize: '10px', color: '#64748b', margin: 0, textTransform: 'uppercase', letterSpacing: '0.5px' }}>{stat.label}</p>
                </div>
              ))}
            </div>

            {/* Personality */}
            <div style={{
              background: 'linear-gradient(145deg, #1e293b 0%, #0f172a 100%)',
              borderRadius: '20px',
              padding: '18px',
              marginBottom: '16px',
              border: '1px solid rgba(148, 163, 184, 0.08)',
              opacity: hasAccess('portrait') ? 1 : 0.6
            }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
                <p style={{ fontSize: '12px', color: '#64748b', margin: 0, fontWeight: '600', letterSpacing: '0.5px' }}>PERSONALITY</p>
                {!hasAccess('portrait') && (
                  <div style={{
                    background: 'rgba(96, 165, 250, 0.15)',
                    padding: '4px 10px',
                    borderRadius: '100px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px'
                  }}>
                    <span style={{ fontSize: '10px' }}>🎨</span>
                    <span style={{ fontSize: '10px', color: '#60a5fa', fontWeight: '600' }}>Portrait</span>
                  </div>
                )}
              </div>
              {hasAccess('portrait') ? (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {petData.personality.map((trait, i) => (
                    <span key={i} style={{
                      background: 'rgba(96, 165, 250, 0.1)',
                      border: '1px solid rgba(96, 165, 250, 0.2)',
                      padding: '8px 16px',
                      borderRadius: '100px',
                      fontSize: '13px',
                      color: '#60a5fa',
                      fontWeight: '500'
                    }}>
                      {trait}
                    </span>
                  ))}
                </div>
              ) : (
                <button
                  onClick={() => setShowUpgradePrompt({ feature: 'Personality Traits', requiredTier: 'portrait' })}
                  style={{
                    width: '100%',
                    padding: '14px',
                    background: 'rgba(96, 165, 250, 0.1)',
                    border: '1px solid rgba(96, 165, 250, 0.2)',
                    borderRadius: '12px',
                    color: '#60a5fa',
                    fontSize: '13px',
                    fontWeight: '600',
                    cursor: 'pointer',
                    fontFamily: 'inherit'
                  }}
                >
                  Unlock with Portrait Tier
                </button>
              )}
            </div>

            {/* Favorites */}
            <div style={{
              background: 'linear-gradient(145deg, #1e293b 0%, #0f172a 100%)',
              borderRadius: '20px',
              padding: '18px',
              marginBottom: '16px',
              border: '1px solid rgba(148, 163, 184, 0.08)',
              opacity: hasAccess('portrait') ? 1 : 0.6
            }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
                <p style={{ fontSize: '12px', color: '#64748b', margin: 0, fontWeight: '600', letterSpacing: '0.5px' }}>FAVORITES</p>
                {!hasAccess('portrait') && (
                  <div style={{
                    background: 'rgba(96, 165, 250, 0.15)',
                    padding: '4px 10px',
                    borderRadius: '100px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px'
                  }}>
                    <span style={{ fontSize: '10px' }}>🎨</span>
                    <span style={{ fontSize: '10px', color: '#60a5fa', fontWeight: '600' }}>Portrait</span>
                  </div>
                )}
              </div>
              {hasAccess('portrait') ? (
                <div style={{ display: 'grid', gap: '12px' }}>
                  {Object.entries(petData.favorites).map(([key, value], i) => (
                    <div key={i} style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center'
                    }}>
                      <span style={{ fontSize: '14px', color: '#64748b', textTransform: 'capitalize' }}>{key}</span>
                      <span style={{ fontSize: '14px', color: '#e2e8f0', fontWeight: '500' }}>{value}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <button
                  onClick={() => setShowUpgradePrompt({ feature: 'Favorites', requiredTier: 'portrait' })}
                  style={{
                    width: '100%',
                    padding: '14px',
                    background: 'rgba(96, 165, 250, 0.1)',
                    border: '1px solid rgba(96, 165, 250, 0.2)',
                    borderRadius: '12px',
                    color: '#60a5fa',
                    fontSize: '13px',
                    fontWeight: '600',
                    cursor: 'pointer',
                    fontFamily: 'inherit'
                  }}
                >
                  Unlock with Portrait Tier
                </button>
              )}
            </div>

            {/* Family */}
            <div style={{
              background: 'linear-gradient(135deg, rgba(96, 165, 250, 0.1) 0%, rgba(139, 92, 246, 0.1) 100%)',
              borderRadius: '20px',
              padding: '18px',
              border: '1px solid rgba(96, 165, 250, 0.15)'
            }}>
              <p style={{ fontSize: '12px', color: '#64748b', margin: '0 0 12px 0', fontWeight: '600', letterSpacing: '0.5px' }}>MY HUMANS</p>
              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                {petData.family.map((member, i) => (
                  <div key={i} style={{
                    background: 'rgba(15, 23, 42, 0.6)',
                    padding: '10px 18px',
                    borderRadius: '12px',
                    fontSize: '14px',
                    fontWeight: '500',
                    color: '#e2e8f0'
                  }}>
                    {member}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Health Tab */}
        {activeTab === 'health' && (
          <div style={{ animation: 'fadeIn 0.4s ease' }}>
            {/* Health Status Banner */}
            <div style={{
              background: 'linear-gradient(135deg, #059669 0%, #047857 100%)',
              borderRadius: '20px',
              padding: '20px',
              marginBottom: '16px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between'
            }}>
              <div>
                <p style={{ fontSize: '12px', margin: '0 0 4px 0', opacity: 0.8, fontWeight: '500' }}>HEALTH STATUS</p>
                <p style={{ fontSize: '20px', margin: 0, fontWeight: '700' }}>All Clear ✓</p>
              </div>
              <div style={{ textAlign: 'right' }}>
                <p style={{ fontSize: '11px', margin: '0 0 2px 0', opacity: 0.7 }}>Last visit</p>
                <p style={{ fontSize: '14px', margin: 0, fontWeight: '600' }}>Nov 15</p>
              </div>
            </div>

            {/* Vaccinations */}
            <div style={{
              background: 'linear-gradient(145deg, #1e293b 0%, #0f172a 100%)',
              borderRadius: '20px',
              padding: '18px',
              marginBottom: '16px',
              border: '1px solid rgba(148, 163, 184, 0.08)'
            }}>
              <p style={{ fontSize: '12px', color: '#64748b', margin: '0 0 14px 0', fontWeight: '600', letterSpacing: '0.5px' }}>VACCINATIONS</p>
              <div style={{ display: 'grid', gap: '10px' }}>
                {vaccinations.map((vax, i) => (
                  <div key={i} style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '12px 14px',
                    background: 'rgba(10, 10, 15, 0.4)',
                    borderRadius: '12px'
                  }}>
                    <div>
                      <p style={{ fontSize: '14px', fontWeight: '600', margin: 0, color: '#e2e8f0' }}>{vax.name}</p>
                      <p style={{ fontSize: '11px', color: '#64748b', margin: '4px 0 0 0' }}>Exp: {vax.expires}</p>
                    </div>
                    <div style={{
                      background: 'rgba(34, 197, 94, 0.15)',
                      color: '#22c55e',
                      padding: '6px 12px',
                      borderRadius: '8px',
                      fontSize: '11px',
                      fontWeight: '700'
                    }}>
                      Current
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Medical History */}
            <div style={{
              background: 'linear-gradient(145deg, #1e293b 0%, #0f172a 100%)',
              borderRadius: '20px',
              padding: '18px',
              marginBottom: '16px',
              border: '1px solid rgba(148, 163, 184, 0.08)'
            }}>
              <p style={{ fontSize: '12px', color: '#64748b', margin: '0 0 14px 0', fontWeight: '600', letterSpacing: '0.5px' }}>VISIT HISTORY</p>
              <div style={{ display: 'grid', gap: '10px' }}>
                {medicalRecords.map((record, i) => (
                  <div 
                    key={i}
                    className="card"
                    onClick={() => setExpandedRecord(expandedRecord === i ? null : i)}
                    style={{
                      padding: '14px',
                      background: 'rgba(10, 10, 15, 0.4)',
                      borderRadius: '14px',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <div style={{
                        width: '40px',
                        height: '40px',
                        borderRadius: '12px',
                        background: 'rgba(96, 165, 250, 0.1)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '18px'
                      }}>
                        {record.icon}
                      </div>
                      <div style={{ flex: 1 }}>
                        <p style={{ fontSize: '14px', fontWeight: '600', margin: 0, color: '#e2e8f0' }}>{record.type}</p>
                        <p style={{ fontSize: '12px', color: '#64748b', margin: '2px 0 0 0' }}>{record.date}</p>
                      </div>
                      <ChevronIcon direction={expandedRecord === i ? 'down' : 'right'} />
                    </div>
                    {expandedRecord === i && (
                      <div style={{ marginTop: '12px', paddingTop: '12px', borderTop: '1px solid rgba(148, 163, 184, 0.1)' }}>
                        <p style={{ fontSize: '13px', color: '#94a3b8', margin: 0 }}>{record.notes}</p>
                        <p style={{ fontSize: '12px', color: '#64748b', margin: '8px 0 0 0' }}>{record.vet}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Emergency Info */}
            <div style={{
              background: 'linear-gradient(145deg, #1e293b 0%, #0f172a 100%)',
              borderRadius: '20px',
              padding: '18px',
              border: '1px solid rgba(148, 163, 184, 0.08)'
            }}>
              <p style={{ fontSize: '12px', color: '#64748b', margin: '0 0 14px 0', fontWeight: '600', letterSpacing: '0.5px' }}>EMERGENCY INFO</p>
              <div style={{ display: 'grid', gap: '14px' }}>
                {emergencyInfo.map((item, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <span style={{ fontSize: '16px' }}>{item.icon}</span>
                    <div style={{ flex: 1 }}>
                      <p style={{ fontSize: '11px', color: '#64748b', margin: 0 }}>{item.label}</p>
                      <p style={{ fontSize: '14px', color: '#e2e8f0', margin: '2px 0 0 0', fontWeight: '500' }}>{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Gallery Tab */}
        {activeTab === 'gallery' && (
          <div style={{ animation: 'fadeIn 0.4s ease' }}>
            {/* Storage indicator */}
            <div style={{
              background: 'linear-gradient(145deg, #1e293b 0%, #0f172a 100%)',
              borderRadius: '16px',
              padding: '14px 18px',
              marginBottom: '16px',
              border: '1px solid rgba(148, 163, 184, 0.08)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{ fontSize: '16px' }}>📸</span>
                <span style={{ fontSize: '13px', color: '#94a3b8' }}>
                  {photos.length} / {getLimit('photos') === Infinity ? '∞' : getLimit('photos')} photos
                </span>
              </div>
              {currentTier !== 'masterpiece' && (
                <button
                  onClick={() => setShowTierModal(true)}
                  style={{
                    background: 'rgba(245, 158, 11, 0.15)',
                    border: 'none',
                    borderRadius: '100px',
                    padding: '6px 12px',
                    color: '#f59e0b',
                    fontSize: '11px',
                    fontWeight: '600',
                    cursor: 'pointer',
                    fontFamily: 'inherit'
                  }}
                >
                  Get Unlimited
                </button>
              )}
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: '12px'
            }}>
              {photos.map((photo) => (
                <div
                  key={photo.id}
                  className="photo-item"
                  onClick={() => setSelectedPhoto(photo)}
                  style={{
                    background: 'linear-gradient(145deg, #1e293b 0%, #0f172a 100%)',
                    borderRadius: '20px',
                    overflow: 'hidden',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    border: '1px solid rgba(148, 163, 184, 0.08)'
                  }}
                >
                  <div style={{
                    aspectRatio: '1',
                    background: `linear-gradient(${135 + photo.id * 20}deg, #1a1a2e, #0f0f1a)`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '48px'
                  }}>
                    {photo.src ? (
                      <img src={photo.src} alt={photo.caption} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    ) : '📷'}
                  </div>
                  <div style={{ padding: '14px' }}>
                    <p style={{ fontSize: '14px', fontWeight: '600', margin: 0, color: '#e2e8f0' }}>{photo.caption}</p>
                    <p style={{ fontSize: '12px', color: '#64748b', margin: '4px 0 0 0' }}>{photo.date}</p>
                  </div>
                </div>
              ))}
            </div>

            <button style={{
              width: '100%',
              padding: '18px',
              marginTop: '16px',
              background: 'transparent',
              border: '2px dashed rgba(96, 165, 250, 0.3)',
              borderRadius: '20px',
              color: '#60a5fa',
              fontSize: '15px',
              fontWeight: '600',
              cursor: 'pointer',
              fontFamily: 'inherit',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px'
            }}>
              <span style={{ fontSize: '20px' }}>+</span>
              Add Photo
            </button>
          </div>
        )}

        {/* Memories Tab */}
        {activeTab === 'memories' && (
          <div style={{ animation: 'fadeIn 0.4s ease' }}>
            {/* Storage indicator */}
            <div style={{
              background: 'linear-gradient(145deg, #1e293b 0%, #0f172a 100%)',
              borderRadius: '16px',
              padding: '14px 18px',
              marginBottom: '16px',
              border: '1px solid rgba(148, 163, 184, 0.08)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{ fontSize: '16px' }}>💝</span>
                <span style={{ fontSize: '13px', color: '#94a3b8' }}>
                  {memories.length} / {getLimit('memories') === Infinity ? '∞' : getLimit('memories')} memories
                </span>
              </div>
              {currentTier !== 'masterpiece' && (
                <button
                  onClick={() => setShowTierModal(true)}
                  style={{
                    background: 'rgba(245, 158, 11, 0.15)',
                    border: 'none',
                    borderRadius: '100px',
                    padding: '6px 12px',
                    color: '#f59e0b',
                    fontSize: '11px',
                    fontWeight: '600',
                    cursor: 'pointer',
                    fontFamily: 'inherit'
                  }}
                >
                  Get Unlimited
                </button>
              )}
            </div>

            <div style={{ position: 'relative' }}>
              {memories.map((memory, i) => (
                <div key={i} style={{
                  display: 'flex',
                  gap: '16px',
                  marginBottom: '16px'
                }}>
                  <div style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    width: '48px',
                    flexShrink: 0
                  }}>
                    <div style={{
                      width: '48px',
                      height: '48px',
                      borderRadius: '16px',
                      background: 'linear-gradient(135deg, rgba(96, 165, 250, 0.2), rgba(139, 92, 246, 0.2))',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '22px',
                      border: '1px solid rgba(96, 165, 250, 0.2)'
                    }}>
                      {memory.emoji}
                    </div>
                    {i < memories.length - 1 && (
                      <div style={{
                        width: '2px',
                        flex: 1,
                        background: 'linear-gradient(to bottom, rgba(96, 165, 250, 0.3), rgba(96, 165, 250, 0.05))',
                        marginTop: '8px'
                      }} />
                    )}
                  </div>

                  <div style={{
                    flex: 1,
                    background: 'linear-gradient(145deg, #1e293b 0%, #0f172a 100%)',
                    borderRadius: '20px',
                    padding: '18px',
                    border: '1px solid rgba(148, 163, 184, 0.08)'
                  }}>
                    <p style={{ fontSize: '11px', color: '#64748b', margin: '0 0 6px 0', fontWeight: '500' }}>{memory.date}</p>
                    <h4 style={{ fontSize: '16px', fontWeight: '700', margin: '0 0 8px 0', color: '#e2e8f0' }}>{memory.title}</h4>
                    <p style={{ fontSize: '14px', color: '#94a3b8', margin: 0, lineHeight: '1.6' }}>{memory.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <button style={{
              width: '100%',
              padding: '18px',
              background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
              border: 'none',
              borderRadius: '16px',
              color: '#fff',
              fontSize: '15px',
              fontWeight: '600',
              cursor: 'pointer',
              fontFamily: 'inherit',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px'
            }}>
              <span style={{ fontSize: '18px' }}>+</span>
              Add Memory
            </button>
          </div>
        )}
      </main>

      {/* Bottom Tab Bar */}
      <nav style={{
        position: 'fixed',
        bottom: 0,
        left: '50%',
        transform: 'translateX(-50%)',
        width: '100%',
        maxWidth: '430px',
        padding: '12px 16px 28px',
        background: 'linear-gradient(to top, rgba(10, 10, 15, 0.98) 60%, transparent)',
        backdropFilter: 'blur(20px)',
        zIndex: 50
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-around',
          background: 'rgba(30, 41, 59, 0.8)',
          borderRadius: '20px',
          padding: '8px',
          border: '1px solid rgba(148, 163, 184, 0.1)'
        }}>
          {tabs.map(tab => {
            const locked = tab.requiredTier && !hasAccess(tab.requiredTier)
            return (
              <button
                key={tab.id}
                className="tab-btn"
                onClick={() => handleTabClick(tab)}
                style={{
                  padding: '12px 16px',
                  border: 'none',
                  borderRadius: '14px',
                  background: activeTab === tab.id ? 'rgba(96, 165, 250, 0.15)' : 'transparent',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '4px',
                  position: 'relative'
                }}
              >
                <TabIcon path={tab.icon} active={activeTab === tab.id} locked={locked} />
                <span style={{
                  fontSize: '10px',
                  fontWeight: '600',
                  color: locked ? '#475569' : activeTab === tab.id ? '#60a5fa' : '#64748b',
                  letterSpacing: '0.3px'
                }}>
                  {tab.label}
                </span>
                {locked && (
                  <div style={{
                    position: 'absolute',
                    top: '6px',
                    right: '10px',
                    width: '14px',
                    height: '14px',
                    borderRadius: '50%',
                    background: '#f59e0b',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <span style={{ fontSize: '8px' }}>👑</span>
                  </div>
                )}
              </button>
            )
          })}
        </div>
      </nav>

      {/* Modals */}
      {showUpgradePrompt && (
        <UpgradePrompt 
          feature={showUpgradePrompt.feature}
          requiredTier={showUpgradePrompt.requiredTier}
          onClose={() => setShowUpgradePrompt(null)}
          onViewPlans={() => {
            setShowUpgradePrompt(null)
            setShowTierModal(true)
          }}
        />
      )}
      {showTierModal && (
        <TierModal 
          currentTier={currentTier}
          currentTierIndex={currentTierIndex}
          onSelect={setCurrentTier}
          onClose={() => setShowTierModal(false)} 
        />
      )}
      {selectedPhoto && (
        <PhotoModal 
          photo={selectedPhoto}
          onClose={() => setSelectedPhoto(null)}
        />
      )}
    </div>
  )
}

export default DoggyDoodlesNapp
