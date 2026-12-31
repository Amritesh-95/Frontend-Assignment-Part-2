import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  clients,
  projects,
  financeRecords,
  hiringCandidates,
  salesDeals,
} from '../data/mockData';
import { Badge, Button, Card, StatCard } from '../components/ui';

const formatCurrency = (amount) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);

export default function Home({ role }) {
  const clientMap = useMemo(() => {
    const map = {};
    clients.forEach((c) => {
      map[c.id] = c;
    });
    return map;
  }, []);

  const overdueProjects = useMemo(
    () => projects.filter((p) => p.status === 'Overdue'),
    []
  );

  const upcomingProjects = useMemo(
    () =>
      projects
        .filter((p) => ['In Progress', 'Review'].includes(p.status))
        .slice(0, 4),
    []
  );

  const overdueInvoicesTotal = useMemo(
    () =>
      financeRecords
        .filter((r) => r.status === 'Overdue')
        .reduce((acc, r) => acc + r.amount, 0),
    []
  );

  const openPipelineTotal = useMemo(
    () =>
      salesDeals
        .filter((d) => d.stage !== 'Closed Won')
        .reduce((acc, d) => acc + d.value, 0),
    []
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-zinc-100">
            Dashboard Overview
          </h1>
          <p className="text-sm text-zinc-400">
            Viewing as <span className="font-medium text-zinc-200">{role === 'admin' ? 'Admin' : 'Editor'}</span> — live snapshot across active operations.
          </p>
        </div>
        <div className="flex gap-2">
          <Link to="/client-call">
            <Button variant="secondary" size="sm">Client Call Prep</Button>
          </Link>
          <Link to="/projects">
            <Button size="sm">View Projects</Button>
          </Link>
        </div>
      </div>

      {/* Role-aware KPI Row */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard
          label="Active Clients"
          value={clients.filter((c) => c.status === 'Active').length}
          hint={`${clients.length} total accounts`}
        />
        <StatCard
          label="Overdue Projects"
          value={overdueProjects.length}
          hint="Needs immediate action"
        />
        {role === 'admin' ? (
          <>
            <StatCard
              label="Overdue Invoices"
              value={formatCurrency(overdueInvoicesTotal)}
              hint={`${financeRecords.filter((r) => r.status === 'Overdue').length} past due`}
            />
            <StatCard
              label="Open Pipeline"
              value={formatCurrency(openPipelineTotal)}
              hint={`${hiringCandidates.filter((c) => c.status === 'Active').length} active candidates`}
            />
          </>
        ) : (
          <>
            <StatCard
              label="In Progress"
              value={projects.filter((p) => p.status === 'In Progress').length}
              hint="Active delivery"
            />
            <StatCard
              label="In Review"
              value={projects.filter((p) => p.status === 'Review').length}
              hint="Awaiting sign-off"
            />
          </>
        )}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Urgent / Overdue */}
        <Card
          title="Needs Attention"
          subtitle="Overdue deliverables and at-risk accounts"
          action={
            <Link to="/projects" className="text-xs font-medium text-red-400 hover:text-red-300">
              View all →
            </Link>
          }
        >
          <div className="space-y-3">
            {overdueProjects.length === 0 ? (
              <p className="text-sm text-zinc-500">All caught up! No overdue projects.</p>
            ) : (
              overdueProjects.map((project) => (
                <div
                  key={project.id}
                  className="flex items-center justify-between gap-3 rounded-lg border border-red-500/20 bg-red-500/5 p-3"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-zinc-100">
                      {project.title}
                    </p>
                    <p className="text-xs text-zinc-400">
                      {clientMap[project.clientId]?.company} • Owner: {project.owner}
                    </p>
                  </div>
                  <div className="flex shrink-0 flex-col items-end gap-1">
                    <Badge>{project.status}</Badge>
                    <span className="text-xs font-medium text-red-400">
                      Due {project.dueDate}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </Card>

        {/* Active Delivery */}
        <Card
          title="Active Work"
          subtitle="In-progress and review milestones"
          action={
            <Link to="/clients" className="text-xs font-medium text-zinc-400 hover:text-zinc-200">
              Clients →
            </Link>
          }
        >
          <div className="space-y-3">
            {upcomingProjects.map((project) => (
              <div
                key={project.id}
                className="flex items-center justify-between gap-3 rounded-lg border border-zinc-800 bg-zinc-950/70 p-3"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-zinc-100">
                    {project.title}
                  </p>
                  <p className="text-xs text-zinc-500">
                    {clientMap[project.clientId]?.company} • Due {project.dueDate}
                  </p>
                </div>
                <Badge>{project.status}</Badge>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}