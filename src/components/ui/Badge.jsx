import React from 'react';

const variantStyles = {
  neutral: 'bg-zinc-800 text-zinc-300 border-zinc-700',
  success: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  warning: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
  danger: 'bg-red-500/10 text-red-400 border-red-500/20',
  info: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
};

export const getStatusVariant = (status = '') => {
  const value = status.toLowerCase();
  if (['active', 'paid', 'done', 'completed', 'closed won', 'offer sent'].includes(value)) {
    return 'success';
  }
  if (['overdue', 'at risk', 'urgent', 'rejected'].includes(value)) {
    return 'danger';
  }
  if (['pending', 'in progress', 'review', 'negotiation', 'high', 'on hold'].includes(value)) {
    return 'warning';
  }
  if (['onboarding', 'planning', 'proposal', 'discovery', 'draft'].includes(value)) {
    return 'info';
  }
  return 'neutral';
};

export default function Badge({ children, variant, className = '' }) {
  const resolvedVariant = variant || getStatusVariant(String(children));

  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium whitespace-nowrap ${
        variantStyles[resolvedVariant] || variantStyles.neutral
      } ${className}`}
    >
      {children}
    </span>
  );
}