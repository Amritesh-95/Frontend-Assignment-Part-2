import React from 'react';

export default function StatCard({
  label,
  value,
  hint,
  icon: Icon,
  trend,
  className = '',
}) {
  return (
    <div
      className={`rounded-xl border border-zinc-800 bg-zinc-900/80 p-5 shadow-sm ${className}`}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-zinc-400">
            {label}
          </p>
          <p className="mt-2 text-2xl font-bold text-zinc-100">{value}</p>
        </div>
        {Icon && (
          <div className="rounded-lg border border-zinc-800 bg-zinc-950 p-2 text-red-400">
            <Icon className="h-5 w-5" />
          </div>
        )}
      </div>

      {(hint || trend) && (
        <div className="mt-3 flex items-center gap-2 text-xs">
          {trend && (
            <span
              className={`font-medium ${
                trend.startsWith('+')
                  ? 'text-emerald-400'
                  : trend.startsWith('-')
                  ? 'text-red-400'
                  : 'text-zinc-300'
              }`}
            >
              {trend}
            </span>
          )}
          {hint && <span className="text-zinc-500">{hint}</span>}
        </div>
      )}
    </div>
  );
}