import React from 'react';

export default function Card({
  title,
  subtitle,
  action,
  children,
  className = '',
}) {
  return (
    <div
      className={`rounded-xl border border-zinc-800 bg-zinc-900/80 p-5 shadow-sm ${className}`}
    >
      {(title || subtitle || action) && (
        <div className="mb-4 flex items-start justify-between gap-4">
          <div>
            {title && (
              <h3 className="text-base font-semibold text-zinc-100">{title}</h3>
            )}
            {subtitle && (
              <p className="mt-0.5 text-sm text-zinc-400">{subtitle}</p>
            )}
          </div>
          {action && <div className="shrink-0">{action}</div>}
        </div>
      )}
      {children}
    </div>
  );
}