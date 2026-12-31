import React from 'react';

const sizeStyles = {
  sm: 'h-7 w-7 text-xs',
  md: 'h-9 w-9 text-sm',
  lg: 'h-12 w-12 text-base',
};

const getInitials = (name = '') =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('');

export default function Avatar({
  name = '',
  src,
  size = 'md',
  className = '',
}) {
  const sizeClass = sizeStyles[size] || sizeStyles.md;

  if (src) {
    return (
      <img
        src={src}
        alt={name}
        className={`shrink-0 rounded-full border border-zinc-700 object-cover ${sizeClass} ${className}`}
      />
    );
  }

  return (
    <div
      title={name}
      className={`inline-flex shrink-0 items-center justify-center rounded-full border border-zinc-700 bg-zinc-800 font-semibold text-zinc-200 ${sizeClass} ${className}`}
    >
      {getInitials(name) || '?'}
    </div>
  );
}