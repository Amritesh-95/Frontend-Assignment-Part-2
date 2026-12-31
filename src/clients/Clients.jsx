import React, { useMemo, useState } from 'react';
import { clients, projects } from '../data/mockData';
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

export default function Clients({ role }) {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedClient, setSelectedClient] = useState(null);

  const filteredClients = useMemo(() => {
    return clients.filter((client) => {
      const matchesSearch =
        client.name.toLowerCase().includes(search.toLowerCase()) ||
        client.company.toLowerCase().includes(search.toLowerCase()) ||
        client.email.toLowerCase().includes(search.toLowerCase());
      const matchesStatus =
        statusFilter === 'All' || client.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [search, statusFilter]);

  const stats = useMemo(() => {
    const total = clients.length;
    const active = clients.filter((c) => c.status === 'Active').length;
    const atRisk = clients.filter((c) => c.status === 'At Risk').length;
    const onboarding = clients.filter((c) => c.status === 'Onboarding').length;
    return { total, active, atRisk, onboarding };
  }, []);

  const linkedProjects = useMemo(() => {
    if (!selectedClient) return [];
    return projects.filter((p) => p.clientId === selectedClient.id);
  }, [selectedClient]);

  const columns = [
    {
      key: 'company',
      label: 'Client',
      render: (row) => (
        <div className="flex items-center gap-3">
          <Avatar name={row.name} size="sm" />
          <div>
            <p className="font-medium text-zinc-100">{row.company}</p>
            <p className="text-xs text-zinc-500">{row.name}</p>
          </div>
        </div>
      ),
    },
    {
      key: 'email',
      label: 'Contact',
      render: (row) => (
        <div className="text-xs">
          <p className="text-zinc-200">{row.email}</p>
          <p className="text-zinc-500">{row.phone}</p>
        </div>
      ),
    },
    {
      key: 'status',
      label: 'Status',
      render: (row) => <Badge>{row.status}</Badge>,
    },
    {
      key: 'activeProjectsCount',
      label: 'Active Projects',
      render: (row) => (
        <span className="font-medium text-zinc-200">
          {row.activeProjectsCount}
        </span>
      ),
    },
    {
      key: 'nextDueDate',
      label: 'Next Due',
      render: (row) => (
        <span
          className={
            row.status === 'At Risk'
              ? 'font-medium text-red-400'
              : 'text-zinc-300'
          }
        >
          {row.nextDueDate}
        </span>
      ),
    },
    {
      key: 'actions',
      label: '',
      render: (row) => (
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setSelectedClient(row)}
        >
          Details
        </Button>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-zinc-100">
          Clients
        </h1>
        <p className="text-sm text-zinc-400">
          Manage client accounts, primary contacts, and delivery health.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard label="Total Clients" value={stats.total} hint="All accounts" />
        <StatCard label="Active" value={stats.active} hint="Healthy delivery" />
        <StatCard label="At Risk" value={stats.atRisk} hint="Requires follow-up" />
        <StatCard label="Onboarding" value={stats.onboarding} hint="Getting started" />
      </div>

      <Card>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <Input
            placeholder="Search company, contact name, or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <Select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            options={['All', 'Active', 'At Risk', 'Onboarding', 'Completed']}
          />
        </div>
      </Card>

      <Table
        columns={columns}
        data={filteredClients}
        emptyMessage="No clients match your current filters."
      />

      <Modal
        isOpen={Boolean(selectedClient)}
        onClose={() => setSelectedClient(null)}
        title={selectedClient?.company || 'Client Details'}
        footer={
          <Button variant="secondary" onClick={() => setSelectedClient(null)}>
            Close
          </Button>
        }
      >
        {selectedClient && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Avatar name={selectedClient.name} size="md" />
                <div>
                  <p className="font-medium text-zinc-100">
                    {selectedClient.name}
                  </p>
                  <p className="text-xs text-zinc-400">{selectedClient.email}</p>
                </div>
              </div>
              <Badge>{selectedClient.status}</Badge>
            </div>

            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-zinc-500">
                Linked Projects ({linkedProjects.length})
              </p>
              <div className="space-y-2">
                {linkedProjects.map((project) => (
                  <div
                    key={project.id}
                    className="flex items-center justify-between rounded-lg border border-zinc-800 bg-zinc-950 p-3"
                  >
                    <div>
                      <p className="text-sm font-medium text-zinc-100">
                        {project.title}
                      </p>
                      <p className="text-xs text-zinc-500">
                        Due {project.dueDate} • Owner: {project.owner}
                      </p>
                    </div>
                    <Badge>{project.status}</Badge>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}