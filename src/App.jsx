import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/sidebar/Sidebar';

import Home from './pages/Home';
import ClientCall from './pages/ClientCall';
import DesignSystem from './pages/DesignSystem';
import Projects from './projects/Projects';
import Clients from './clients/Clients';
import Finance from './finance/Finance';
import Hiring from './hiring/Hiring';
import Sales from './sales/Sales';

const AdminRoute = ({ role, children }) =>
  role === 'admin' ? children : <Navigate to="/" replace />;

export default function App() {
  const [role, setRole] = useState('admin');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <BrowserRouter>
      <div className="flex h-screen overflow-hidden bg-zinc-950 text-zinc-100">
        <Sidebar
          role={role}
          setRole={setRole}
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />

        <div className="flex flex-1 flex-col overflow-hidden">
          <header className="flex h-16 shrink-0 items-center justify-between border-b border-zinc-800 px-4 lg:hidden">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-1.5 text-sm font-medium text-zinc-200 hover:bg-zinc-800"
            >
              Menu
            </button>
            <span className="text-sm font-semibold">
              Workspace ({role === 'admin' ? 'Admin' : 'Editor'})
            </span>
            <div className="w-12" />
          </header>

          <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
            <Routes>
              <Route path="/" element={<Home role={role} />} />
              <Route path="/projects" element={<Projects role={role} />} />
              <Route path="/clients" element={<Clients role={role} />} />
              
              <Route path="/client-call" element={<AdminRoute role={role}><ClientCall role={role} /></AdminRoute>} />
              <Route path="/design-system" element={<AdminRoute role={role}><DesignSystem /></AdminRoute>} />
              <Route path="/finance" element={<AdminRoute role={role}><Finance /></AdminRoute>} />
              <Route path="/hiring" element={<AdminRoute role={role}><Hiring /></AdminRoute>} />
              <Route path="/sales" element={<AdminRoute role={role}><Sales /></AdminRoute>} />

              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
        </div>
      </div>
    </BrowserRouter>
  );
}