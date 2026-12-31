import React, { useState } from 'react';
import {
  Avatar,
  Badge,
  Button,
  Card,
  Input,
  Modal,
  Select,
  StatCard,
  Table,
} from '../components/ui';

const COLOR_TOKENS = [
  { name: 'Canvas', token: 'bg-zinc-950', hex: '#09090b', usage: 'App background' },
  { name: 'Surface', token: 'bg-zinc-900', hex: '#18181b', usage: 'Cards & modals' },
  { name: 'Border', token: 'bg-zinc-800', hex: '#27272a', usage: 'Dividers & inputs' },
  { name: 'Text Primary', token: 'bg-zinc-100', hex: '#f4f4f5', usage: 'Headings & data' },
  { name: 'Text Muted', token: 'bg-zinc-400', hex: '#a1a1aa', usage: 'Labels & subtitles' },
  { name: 'Accent', token: 'bg-red-600', hex: '#dc2626', usage: 'Primary CTAs & active nav' },
];

const TYPE_SCALE = [
  { label: 'Page Title', className: 'text-2xl font-bold tracking-tight text-zinc-100', meta: '24px / Bold' },
  { label: 'Section Heading', className: 'text-lg font-semibold text-zinc-100', meta: '18px / Semibold' },
  { label: 'Card Title', className: 'text-base font-semibold text-zinc-100', meta: '16px / Semibold' },
  { label: 'Body Text', className: 'text-sm text-zinc-300', meta: '14px / Regular' },
  { label: 'Caption / Label', className: 'text-xs font-medium text-zinc-400', meta: '12px / Medium' },
  { label: 'Overline', className: 'text-[11px] font-semibold uppercase tracking-wider text-zinc-500', meta: '11px / Uppercase' },
];

const SPACING_SCALE = [
  { token: 'p-1', px: '4px', width: 'w-4' },
  { token: 'p-2', px: '8px', width: 'w-8' },
  { token: 'p-3', px: '12px', width: 'w-12' },
  { token: 'p-4', px: '16px', width: 'w-16' },
  { token: 'p-6', px: '24px', width: 'w-24' },
  { token: 'p-8', px: '32px', width: 'w-32' },
];

const sampleColumns = [
  { key: 'name', label: 'Project' },
  {
    key: 'status',
    label: 'Status',
    render: (row) => (
      <Badge variant={row.status === 'Draft' ? 'default' : undefined}>
        {row.status}
      </Badge>
    ),
  },
  { key: 'owner', label: 'Owner' },
  { key: 'dueDate', label: 'Due Date' },
];

const sampleRows = [
  { id: '1', name: 'Design System Refresh', status: 'In Progress', owner: 'Ananya', dueDate: '2027-01-06' },
  { id: '2', name: 'API Rate-Limit Dashboard', status: 'Overdue', owner: 'Vikram', dueDate: '2026-12-30' },
  { id: '3', name: 'Campaign Asset Library', status: 'Draft', owner: 'Tanvi', dueDate: '2027-01-30' },
];

export default function DesignSystem() {
  const [modalOpen, setModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('Overview');

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-zinc-100">
          Design System
        </h1>
        <p className="text-sm text-zinc-400">
          Foundations (colours, type scale, spacing) and core reusable UI primitives in{' '}
          <code className="text-zinc-300">src/components/ui</code>.
        </p>
      </div>

      {/* Foundations */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Card title="Colours" subtitle="Dark zinc palette & accent token">
          <div className="space-y-2.5">
            {COLOR_TOKENS.map((c) => (
              <div key={c.name} className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className={`h-7 w-7 shrink-0 rounded-md border border-zinc-700 ${c.token}`} />
                  <div>
                    <p className="text-xs font-medium text-zinc-100">{c.name}</p>
                    <p className="text-[11px] text-zinc-500">{c.usage}</p>
                  </div>
                </div>
                <code className="text-[11px] text-zinc-400">{c.hex}</code>
              </div>
            ))}
          </div>
        </Card>

        <Card title="Type Scale" subtitle="Hierarchy & font weights">
          <div className="space-y-3">
            {TYPE_SCALE.map((t) => (
              <div key={t.label} className="flex items-baseline justify-between gap-2 border-b border-zinc-800/70 pb-2 last:border-0 last:pb-0">
                <span className={t.className}>{t.label}</span>
                <span className="shrink-0 text-[11px] text-zinc-500">{t.meta}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card title="Spacing" subtitle="4px base layout rhythm">
          <div className="space-y-3">
            {SPACING_SCALE.map((s) => (
              <div key={s.token} className="flex items-center gap-3">
                <code className="w-10 text-xs text-zinc-400">{s.token}</code>
                <div className={`h-3 rounded bg-red-600/80 ${s.width}`} />
                <span className="text-xs text-zinc-500">{s.px}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Core Components */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card title="Buttons" subtitle="Action variants, sizes, and disabled state">
          <div className="flex flex-wrap gap-3">
            <Button variant="primary">Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="danger">Danger</Button>
            <Button variant="primary" disabled>Disabled</Button>
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <Button size="sm">Small</Button>
            <Button size="md">Medium</Button>
            <Button size="lg">Large</Button>
          </div>
        </Card>

        <Card title="Badges" subtitle="Semantic status mapping">
          <div className="flex flex-wrap gap-2">
            <Badge>Active</Badge>
            <Badge>Paid</Badge>
            <Badge>Pending</Badge>
            <Badge>In Progress</Badge>
            <Badge>Overdue</Badge>
            <Badge>At Risk</Badge>
            <Badge>Onboarding</Badge>
            <Badge variant="default">Draft</Badge>
          </div>
        </Card>

        <Card title="Form Controls" subtitle="Inputs and selects">
          <div className="space-y-4">
            <Input label="Project Name" placeholder="e.g. Design System Refresh" />
            <Input label="Validation Error" error="This field is required." placeholder="Invalid value" />
            <Select label="Priority" options={['Urgent', 'High', 'Medium', 'Low']} />
          </div>
        </Card>

        <Card title="Avatars & Modal" subtitle="Identity primitives and overlays">
          <div className="flex items-center gap-4">
            <Avatar name="Amritesh Kumar" size="sm" />
            <Avatar name="Priya Sharma" size="md" />
            <Avatar name="Daniel Brooks" size="lg" />
          </div>
          <div className="mt-5">
            <Button variant="secondary" onClick={() => setModalOpen(true)}>
              Open Sample Modal
            </Button>
          </div>
        </Card>

        <Card title="Tabs" subtitle="In-page view switcher">
          <div className="inline-flex rounded-lg border border-zinc-800 bg-zinc-950 p-1">
            {['Overview', 'Activity', 'Files'].map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                  activeTab === tab
                    ? 'bg-zinc-800 text-zinc-100'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
          <p className="mt-3 text-xs text-zinc-400">
            Active tab: <span className="font-medium text-zinc-200">{activeTab}</span>
          </p>
        </Card>

        <Card title="Alerts" subtitle="Inline feedback banners">
          <div className="space-y-2.5 text-xs">
            <div className="rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-amber-300">
              <strong className="font-semibold">Heads up:</strong> Waiting on client sign-off for Q1 tokens.
            </div>
            <div className="rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-red-300">
              <strong className="font-semibold">Overdue:</strong> 2 deliverables require immediate attention.
            </div>
          </div>
        </Card>
      </div>

      <Card title="Empty State" subtitle="Fallback shown when filters return no records">
        <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-zinc-800 bg-zinc-950/60 px-6 py-8 text-center">
          <p className="text-sm font-medium text-zinc-200">No matching projects</p>
          <p className="mt-1 text-xs text-zinc-500">
            Try clearing your search or switching the status filter.
          </p>
          <Button variant="secondary" size="sm" className="mt-4">
            Reset Filters
          </Button>
        </div>
      </Card>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard label="Revenue" value="$52,550" trend="+12%" hint="vs last month" />
        <StatCard label="Active Tasks" value="18" hint="Across 5 modules" />
        <StatCard label="Overdue" value="2" trend="-1" hint="from yesterday" />
      </div>

      <Card title="Data Table" subtitle="Reusable table primitive with custom cell renderers">
        <Table
          columns={sampleColumns}
          data={sampleRows}
          emptyMessage="No sample items found."
        />
      </Card>

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Sample Modal"
        footer={
          <>
            <Button variant="ghost" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button onClick={() => setModalOpen(false)}>Confirm</Button>
          </>
        }
      >
        <p>This modal supports Escape-key dismissal and clicking the backdrop to close.</p>
      </Modal>
    </div>
  );
}