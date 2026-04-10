import React, { useState } from 'react';

export function KeyboardHints() {
  const [isOpen, setIsOpen] = useState(false);

  const shortcuts = [
    { key: '↑ / W',      label: 'Scroll up' },
    { key: '↓ / S',      label: 'Scroll down' },
    { key: 'Enter / Space', label: 'Select / Play' },
    { key: 'Esc / M',    label: 'Menu / Back' },
    { key: 'P',          label: 'Play · Pause' },
    { key: '← →',        label: 'Prev · Next track' },
  ];

  return (
    <>
      {/* Floating trigger */}
      <button
        onClick={() => setIsOpen(o => !o)}
        aria-label="Keyboard shortcuts"
        style={{
          position: 'fixed',
          bottom: '16px',
          right: '16px',
          width: '38px',
          height: '38px',
          borderRadius: '50%',
          background: 'rgba(255,255,255,0.12)',
          backdropFilter: 'blur(8px)',
          border: '1px solid rgba(255,255,255,0.2)',
          color: '#fff',
          fontSize: '16px',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 100,
          transition: 'background 0.2s',
        }}
        onMouseEnter={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.22)')}
        onMouseLeave={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.12)')}
      >
        ⌨
      </button>

      {/* Modal overlay */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          style={{
            position: 'fixed', inset: 0,
            background: 'rgba(0,0,0,0.6)',
            backdropFilter: 'blur(4px)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            zIndex: 200,
            padding: '16px',
          }}
        >
          <div
            onClick={e => e.stopPropagation()}
            style={{
              background: '#1c1c1e',
              border: '1px solid rgba(255,255,255,0.12)',
              borderRadius: '16px',
              padding: '24px',
              width: '100%',
              maxWidth: '320px',
              boxShadow: '0 24px 64px rgba(0,0,0,0.7)',
            }}
          >
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <div>
                <div style={{ fontSize: '16px', fontWeight: 700, color: '#fff', letterSpacing: '-0.3px' }}>
                  Keyboard Shortcuts
                </div>
                <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.4)', marginTop: '2px' }}>
                  Control NeoPod from your keyboard
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                style={{
                  width: '28px', height: '28px', borderRadius: '50%',
                  background: 'rgba(255,255,255,0.1)', border: 'none',
                  color: '#fff', fontSize: '14px', cursor: 'pointer',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}
              >
                ✕
              </button>
            </div>

            {/* Shortcuts list */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {shortcuts.map(s => (
                <div
                  key={s.key}
                  style={{
                    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                    padding: '10px 12px',
                    background: 'rgba(255,255,255,0.05)',
                    borderRadius: '8px',
                  }}
                >
                  <span style={{ fontSize: '13px', color: 'rgba(255,255,255,0.75)' }}>{s.label}</span>
                  <kbd style={{
                    padding: '3px 8px',
                    background: 'rgba(255,255,255,0.1)',
                    border: '1px solid rgba(255,255,255,0.15)',
                    borderRadius: '5px',
                    fontSize: '11px',
                    fontFamily: 'monospace',
                    color: '#fff',
                    letterSpacing: '0.05em',
                  }}>
                    {s.key}
                  </kbd>
                </div>
              ))}
            </div>

            {/* Tip */}
            <div style={{
              marginTop: '16px', padding: '10px 12px',
              background: 'rgba(68,102,204,0.2)',
              border: '1px solid rgba(68,102,204,0.3)',
              borderRadius: '8px',
              fontSize: '11px',
              color: 'rgba(180,200,255,0.85)',
              lineHeight: 1.5,
            }}>
              💡 Rotate the scroll wheel with your mouse or finger for the authentic iPod experience.
            </div>
          </div>
        </div>
      )}
    </>
  );
}