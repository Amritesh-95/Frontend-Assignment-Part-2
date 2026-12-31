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
} from '../components/ui';

export default function DesignSystem() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-zinc-100">
          Design System
        </h1>
        <p className="text-sm text-zinc-400">
          Living reference for the reusable UI primitives in <code className="text-zinc-300">src/components/ui</code>.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card title="Buttons" subtitle="Action variants and sizes">
          <div className="flex flex-wrap gap-3">
            <Button variant="primary">Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="danger">Danger</Button>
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
            <Badge>Draft</Badge>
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
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard label="Revenue" value="$52,550" trend="+12%" hint="vs last month" />
        <StatCard label="Active Tasks" value="18" hint="Across 5 modules" />
        <StatCard label="Overdue" value="2" trend="-1" hint="from yesterday" />
      </div>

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