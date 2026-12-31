import React from 'react';

export default function Select({
  label,
  options = [],
  className = '',
  id,
  ...props
}) {
  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={id}
          className="mb-1.5 block text-xs font-medium text-zinc-400"
        >
          {label}
        </label>
      )}
      <select
        id={id}
        className={`w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 transition-colors focus:border-zinc-600 focus:outline-none focus:ring-2 focus:ring-red-500/20 ${className}`}
        {...props}
      >
        {options.map((opt) =>
          typeof opt === 'string' ? (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ) : (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          )
        )}
      </select>
    </div>
  );
}