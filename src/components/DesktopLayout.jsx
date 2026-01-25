import React from 'react'
import { TabIcon, LockIcon } from './Icons'
import { layout, colors } from '../styles/theme'

export const Sidebar = ({ tabs, activeTab, onTabClick, hasAccess }) => {
  return (
    <aside style={{
      width: `${layout.sidebarWidth}px`,
      height: '100vh',
      position: 'fixed',
      left: 0,
      top: 0,
      background: 'linear-gradient(180deg, #12121a 0%, #0a0a0f 100%)',
      borderRight: '1px solid rgba(148, 163, 184, 0.08)',
      display: 'flex',
      flexDirection: 'column',
      zIndex: 40,
      animation: 'slideInLeft 0.3s ease'
    }}>
      {/* Logo area */}
      <div style={{
        padding: '24px 20px',
        borderBottom: '1px solid rgba(148, 163, 184, 0.08)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{
            width: '40px',
            height: '40px',
            borderRadius: '12px',
            background: 'linear-gradient(145deg, #1e293b, #0f172a)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            border: '1px solid rgba(148, 163, 184, 0.1)'
          }}>
            <span style={{ fontSize: '20px' }}>🐕</span>
          </div>
          <div>
            <p style={{
              fontSize: '11px',
              color: '#64748b',
              margin: 0,
              fontWeight: '500',
              letterSpacing: '0.5px'
            }}>
              DOGGYDOODLES
            </p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav style={{
        flex: 1,
        padding: '16px 12px',
        display: 'flex',
        flexDirection: 'column',
        gap: '4px'
      }}>
        {tabs.map(tab => {
          const locked = tab.requiredTier && !hasAccess(tab.requiredTier)
          const isActive = activeTab === tab.id

          return (
            <button
              key={tab.id}
              className="sidebar-btn"
              onClick={() => onTabClick(tab)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '14px 16px',
                border: 'none',
                borderRadius: '12px',
                background: isActive ? 'rgba(96, 165, 250, 0.15)' : 'transparent',
                cursor: 'pointer',
                width: '100%',
                textAlign: 'left',
                position: 'relative'
              }}
            >
              <TabIcon path={tab.icon} active={isActive} locked={locked} />
              <span style={{
                fontSize: '14px',
                fontWeight: isActive ? '600' : '500',
                color: locked ? '#475569' : isActive ? '#60a5fa' : '#94a3b8'
              }}>
                {tab.label}
              </span>
              {locked && (
                <div style={{
                  marginLeft: 'auto',
                  width: '18px',
                  height: '18px',
                  borderRadius: '50%',
                  background: '#f59e0b',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <span style={{ fontSize: '9px' }}>👑</span>
                </div>
              )}
            </button>
          )
        })}
      </nav>

      {/* Footer */}
      <div style={{
        padding: '16px 12px',
        borderTop: '1px solid rgba(148, 163, 184, 0.08)'
      }}>
        <p style={{
          fontSize: '11px',
          color: '#475569',
          margin: 0,
          textAlign: 'center'
        }}>
          DoggyDoodles v1.0
        </p>
      </div>
    </aside>
  )
}

export const DesktopContainer = ({ children, showSidebar }) => {
  return (
    <div style={{
      marginLeft: showSidebar ? `${layout.sidebarWidth}px` : 0,
      minHeight: '100vh',
      transition: 'margin-left 0.3s ease'
    }}>
      {children}
    </div>
  )
}
