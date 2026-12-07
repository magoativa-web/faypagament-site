import type { ReactNode } from 'react'

/** Logo oficial do FayPagament (extraída do gestor). */
export function Logo({ compact = false }: { compact?: boolean }): ReactNode {
  return (
    <span className="brand" aria-label="FayPagament">
      <span className="brand__mark" aria-hidden="true">
        <svg viewBox="0 0 48 48" width="100%" height="100%">
          <defs>
            <linearGradient id="fay-site-bg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#0f5b42" />
              <stop offset="1" stopColor="#06271d" />
            </linearGradient>
            <linearGradient id="fay-site-gold" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#f7d08a" />
              <stop offset="1" stopColor="#d99a32" />
            </linearGradient>
          </defs>
          <rect x="1" y="1" width="46" height="46" rx="13" fill="url(#fay-site-bg)" />
          <rect x="1" y="1" width="46" height="46" rx="13" fill="none" stroke="#ffffff" strokeOpacity="0.14" />
          <path d="M16.5 34V14h16v4.8H21.6v4h9.2v4.6h-9.2V34z" fill="#f2f8f5" />
          <circle cx="35" cy="13.5" r="3.8" fill="url(#fay-site-gold)" />
        </svg>
      </span>
      {!compact ? (
        <span className="brand__text">
          <strong>FAY<span>PAGAMENT</span></strong>
          <small>GESTÃO E COBRANÇA</small>
        </span>
      ) : null}
    </span>
  )
}
