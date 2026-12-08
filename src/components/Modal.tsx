'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { IcoX } from './Icons';

export function Modal({ title, subtitle, onClose, children, footer, width, head }: {
  title?: string;
  subtitle?: string;
  head?: ReactNode;
  onClose: () => void;
  children: ReactNode;
  footer?: ReactNode;
  width?: number;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  /* Schließen nur, wenn Drücken und Loslassen beide auf dem Hintergrund
     landen. Ein Tipp, der das Fenster gerade erst geöffnet hat, schickt auf
     Touch-Geräten noch Maus-Ereignisse hinterher – die dürfen es nicht
     gleich wieder zumachen. Ebenso wenig ein Markieren, das im Feld beginnt. */
  const downOnScrim = useRef(false);

  return (
    <div className="scrim on"
      onPointerDown={(e) => { downOnScrim.current = e.target === e.currentTarget; }}
      onClick={(e) => {
        if (downOnScrim.current && e.target === e.currentTarget) onClose();
        downOnScrim.current = false;
      }}>
      <div className="modal" style={width ? { width } : undefined}>
        <div className="modal-head">
          <div style={{ flex: 1 }}>
            {head}
            {title && <h3>{title}</h3>}
            {subtitle && <p>{subtitle}</p>}
          </div>
          <button className="icon-btn" onClick={onClose} aria-label="Schließen"><IcoX /></button>
        </div>
        <div className="modal-body">{children}</div>
        {footer && <div className="modal-foot">{footer}</div>}
      </div>
    </div>
  );
}
