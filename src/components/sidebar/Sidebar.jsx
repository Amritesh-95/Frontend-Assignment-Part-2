import React from 'react';
import { NavLink } from 'react-router-dom';
import { Avatar, Badge } from '../ui';

const NAV_ITEMS = [
  { label: 'Home', path: '/', roles: ['admin', 'editor'] },
  { label: 'Projects', path: '/projects', roles: ['admin', 'editor'] },
  { label: 'Clients', path: '/clients', roles: ['admin', 'editor'] },
  { label: 'Finance', path: '/finance', roles: ['admin'] },
  { label: 'Hiring', path: '/hiring', roles: ['admin'] },
  { label: 'Sales', path: '/sales', roles: ['admin'] },
  { label: 'Client Call', path: '/client-call', roles: ['admin', 'editor'] },
  { label: 'Design System', path: '/design-system', roles: ['admin', 'editor'] },
];

export default function Sidebar({ role, setRole, isOpen = false, onClose }) {
  const visibleItems = NAV_ITEMS.filter((item) => item.roles.includes(role));

  return (
    <>
      {/* Mobile backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/60 backdrop-blur-sm lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-zinc-800 bg-zinc-950 transition-transform duration-200 lg:static lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Brand Header */}
        <div className="flex h-16 items-center justify-between border-b border-zinc-800 px-5">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-red-600 text-sm font-bold text-white">
              W
            </div>
            <span className="text-base font-semibold tracking-tight text-zinc-100">
              Workspace
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close sidebar"
            className="rounded-md p-1 text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100 lg:hidden"
          >
            ✕
          </button>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
          <p className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
            Menu
          </p>
          {visibleItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={onClose}
              end={item.path === '/'}
              className={({ isActive }) =>
                `flex items-center justify-between rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-red-600/15 text-red-400 border border-red-500/20'
                    : 'text-zinc-400 border border-transparent hover:bg-zinc-900 hover:text-zinc-100'
                }`
              }
            >
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        {/* Role Switcher & Profile Footer */}
        <div className="border-t border-zinc-800 p-4">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-xs font-medium text-zinc-400">Active Role</span>
            <Badge variant={role === 'admin' ? 'danger' : 'info'}>
              {role === 'admin' ? 'Admin' : 'Editor'}
            </Badge>
          </div>

          <div className="grid grid-cols-2 gap-1 rounded-lg border border-zinc-800 bg-zinc-900 p-1">
            <button
              type="button"
              onClick={() => setRole('admin')}
              className={`rounded-md py-1.5 text-xs font-medium transition-colors ${
                role === 'admin'
                  ? 'bg-red-600 text-white shadow-sm'
                  : 'text-zinc-400 hover:text-zinc-100'
              }`}
            >
              Admin
            </button>
            <button
              type="button"
              onClick={() => setRole('editor')}
              className={`rounded-md py-1.5 text-xs font-medium transition-colors ${
                role === 'editor'
                  ? 'bg-zinc-700 text-white shadow-sm'
                  : 'text-zinc-400 hover:text-zinc-100'
              }`}
            >
              Editor
            </button>
          </div>

          <div className="mt-4 flex items-center gap-3 pt-1">
            <Avatar name={role === 'admin' ? 'Amritesh Admin' : 'Editor User'} size="sm" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-zinc-100">
                {role === 'admin' ? 'Amritesh' : 'Editor View'}
              </p>
              <p className="truncate text-xs text-zinc-500">
                {role === 'admin' ? 'Full access (5 modules)' : 'Projects & Clients only'}
              </p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}