import React, { useEffect } from 'react'

export function Modal({ id, open, onClose, title, children }) {
  // Lock body scroll when open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [open])

  return (
    <div
      className={`modal-overlay ${open ? 'open' : ''}`}
      onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
    >
      <div className="modal-sheet">
        {/* Handle bar */}
        <div className="w-10 h-1 bg-[#e2e8f0] rounded mx-auto mb-4" />
        {title && (
          <h2 className="font-display text-xl mb-4 text-[#0f172a]">{title}</h2>
        )}
        {children}
      </div>
    </div>
  )
}
