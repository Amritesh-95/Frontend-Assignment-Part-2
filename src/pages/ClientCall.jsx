import React, { useMemo, useState } from 'react';
import { clients, projects, financeRecords, salesDeals } from '../data/mockData';
import { Avatar, Badge, Card, Select } from '../components/ui';

const formatCurrency = (amount) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);

export default function ClientCall({ role }) {
  const [selectedClientId, setSelectedClientId] = useState(clients[0]?.id || '');

  const client = useMemo(
    () => clients.find((c) => c.id === selectedClientId),
    [selectedClientId]
  );

  const clientProjects = useMemo(
    () => projects.filter((p) => p.clientId === selectedClientId),
    [selectedClientId]
  );

  const clientInvoices = useMemo(
    () => financeRecords.filter((r) => r.clientId === selectedClientId),
    [selectedClientId]
  );

  const clientDeals = useMemo(
    () => salesDeals.filter((d) => d.clientId === selectedClientId),
    [selectedClientId]
  );

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-zinc-100">
            Client Call Brief
          </h1>
          <p className="text-sm text-zinc-400">
            One-screen summary to pull up right before hopping on a call.
          </p>
        </div>
        <div className="w-full sm:w-72">
          <Select
            label="Select Client"
            value={selectedClientId}
            onChange={(e) => setSelectedClientId(e.target.value)}
            options={clients.map((c) => ({ value: c.id, label: c.company }))}
          />
        </div>
      </div>

      {client && (
        <>
          {/* Compact Header + Last Client Message (above the fold) */}
          <Card className="p-4">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex items-center gap-4">
                <Avatar name={client.name} size="lg" />
                <div>
                  <div className="flex items-center gap-2.5">
                    <h2 className="text-lg font-semibold text-zinc-100">
                      {client.company}
                    </h2>
                    <Badge>{client.status}</Badge>
                  </div>
                  <p className="text-sm text-zinc-400">
                    {client.name} • {client.email} • Next due {client.nextDueDate}
                  </p>
                </div>
              </div>

              <div className="rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 lg:max-w-sm">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
                  Last Client Message • {client.lastClientMessage?.date}
                </p>
                <p className="mt-0.5 text-xs leading-snug text-zinc-200">
                  “{client.lastClientMessage?.text || 'No recent message logged.'}”
                </p>
              </div>
            </div>
          </Card>

          {/* Explicit Ball-in-Court Split */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <Card
              className="p-4"
              title="Waiting on Client"
              subtitle="Items blocked on client feedback or approval"
              action={<Badge variant="warning">Ball with them</Badge>}
            >
              {client.waitingOn === 'client' ? (
                <div className="rounded-lg border border-amber-500/20 bg-amber-500/5 p-3 text-sm text-zinc-200">
                  {client.waitingNote}
                </div>
              ) : (
                <p className="text-sm text-zinc-500">
                  Nothing currently waiting on the client.
                </p>
              )}
            </Card>

            <Card
              className="p-4"
              title="Waiting on Us"
              subtitle="Action items our team owes next"
              action={<Badge variant="danger">Ball with us</Badge>}
            >
              {client.waitingOn === 'us' ? (
                <div className="rounded-lg border border-red-500/20 bg-red-500/5 p-3 text-sm text-zinc-200">
                  {client.waitingNote}
                </div>
              ) : (
                <p className="text-sm text-zinc-500">
                  Nothing currently overdue on our end.
                </p>
              )}
            </Card>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <Card
              className="p-4"
              title={`Projects (${clientProjects.length})`}
              subtitle="Current deliverables and status"
            >
              <div className="space-y-3">
                {clientProjects.length === 0 ? (
                  <p className="text-sm text-zinc-500">No linked projects.</p>
                ) : (
                  clientProjects.map((p) => (
                    <div
                      key={p.id}
                      className="rounded-lg border border-zinc-800 bg-zinc-950 p-3.5"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <p className="font-medium text-zinc-100">{p.title}</p>
                        <Badge>{p.status}</Badge>
                      </div>
                      <p className="mt-1 text-xs text-zinc-400">
                        {p.description}
                      </p>
                      <p className="mt-2 text-xs text-zinc-500">
                        Owner: {p.owner} • Priority: {p.priority} • Due: {p.dueDate}
                      </p>
                    </div>
                  ))
                )}
              </div>
            </Card>

            {role === 'admin' ? (
              <div className="space-y-6">
                <Card
                  className="p-4"
                  title={`Invoices (${clientInvoices.length})`}
                  subtitle="Billing snapshot"
                >
                  <div className="space-y-2.5">
                    {clientInvoices.map((inv) => (
                      <div
                        key={inv.id}
                        className="flex items-center justify-between rounded-lg border border-zinc-800 bg-zinc-950 p-3"
                      >
                        <div>
                          <p className="font-mono text-xs font-semibold text-zinc-200">
                            {inv.id.toUpperCase()}
                          </p>
                          <p className="text-xs text-zinc-500">
                            Due {inv.dueDate}
                          </p>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="text-sm font-semibold text-zinc-100">
                            {formatCurrency(inv.amount)}
                          </span>
                          <Badge>{inv.status}</Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>

                <Card
                  className="p-4"
                  title={`Sales Deals (${clientDeals.length})`}
                  subtitle="Open and closed opportunities"
                >
                  <div className="space-y-2.5">
                    {clientDeals.map((deal) => (
                      <div
                        key={deal.id}
                        className="flex items-center justify-between rounded-lg border border-zinc-800 bg-zinc-950 p-3"
                      >
                        <div>
                          <p className="text-sm font-medium text-zinc-100">
                            {deal.title}
                          </p>
                          <p className="text-xs text-zinc-500">
                            Owner: {deal.owner} • Close: {deal.expectedClose}
                          </p>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="text-sm font-semibold text-zinc-100">
                            {formatCurrency(deal.value)}
                          </span>
                          <Badge>{deal.stage}</Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
              </div>
            ) : (
              <Card className="p-4" title="Billing & Sales" subtitle="Restricted in Editor role">
                <p className="text-sm text-zinc-400">
                  Switch to the <span className="font-medium text-zinc-200">Admin</span> role in the sidebar to view invoices and active sales deals for this client.
                </p>
              </Card>
            )}
          </div>
        </>
      )}
    </div>
  );
}