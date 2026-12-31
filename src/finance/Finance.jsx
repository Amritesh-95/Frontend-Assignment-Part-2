import React, { useMemo, useState } from 'react';
import { financeRecords, clients } from '../data/mockData';
import {
  Badge,
  Button,
  Card,
  Input,
  Modal,
  Select,
  StatCard,
  Table,
} from '../components/ui';

const formatCurrency = (amount, currency = 'USD') =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(amount);

export default function Finance() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedInvoice, setSelectedInvoice] = useState(null);

  const clientMap = useMemo(() => {
    const map = {};
    clients.forEach((c) => {
      map[c.id] = c;
    });
    return map;
  }, []);

  const filteredRecords = useMemo(() => {
    return financeRecords.filter((inv) => {
      const client = clientMap[inv.clientId];
      const matchesSearch =
        inv.id.toLowerCase().includes(search.toLowerCase()) ||
        (client?.company || '').toLowerCase().includes(search.toLowerCase());
      const matchesStatus =
        statusFilter === 'All' || inv.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [search, statusFilter, clientMap]);

  const stats = useMemo(() => {
    const sumByStatus = (status) =>
      financeRecords
        .filter((r) => r.status === status)
        .reduce((acc, r) => acc + r.amount, 0);

    return {
      total: financeRecords.reduce((acc, r) => acc + r.amount, 0),
      paid: sumByStatus('Paid'),
      pending: sumByStatus('Pending'),
      overdue: sumByStatus('Overdue'),
    };
  }, []);

  const columns = [
    {
      key: 'id',
      label: 'Invoice',
      render: (row) => (
        <span className="font-mono text-xs font-semibold text-zinc-100">
          {row.id.toUpperCase()}
        </span>
      ),
    },
    {
      key: 'client',
      label: 'Client',
      render: (row) => (
        <div>
          <p className="font-medium text-zinc-100">
            {clientMap[row.clientId]?.company || 'Unknown Client'}
          </p>
          <p className="text-xs text-zinc-500">
            {clientMap[row.clientId]?.name || ''}
          </p>
        </div>
      ),
    },
    {
      key: 'amount',
      label: 'Amount',
      render: (row) => (
        <span className="font-semibold text-zinc-100">
          {formatCurrency(row.amount, row.currency)}
        </span>
      ),
    },
    {
      key: 'status',
      label: 'Status',
      render: (row) => <Badge>{row.status}</Badge>,
    },
    {
      key: 'dueDate',
      label: 'Due Date',
      render: (row) => (
        <span
          className={
            row.status === 'Overdue'
              ? 'font-medium text-red-400'
              : 'text-zinc-300'
          }
        >
          {row.dueDate}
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
          onClick={() => setSelectedInvoice(row)}
        >
          View
        </Button>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-zinc-100">
          Finance
        </h1>
        <p className="text-sm text-zinc-400">
          Monitor invoices, collected revenue, and overdue balances.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard label="Total Billed" value={formatCurrency(stats.total)} hint="10 invoices" />
        <StatCard label="Collected" value={formatCurrency(stats.paid)} hint="Paid invoices" />
        <StatCard label="Pending" value={formatCurrency(stats.pending)} hint="Awaiting payment" />
        <StatCard label="Overdue" value={formatCurrency(stats.overdue)} hint="Past due date" />
      </div>

      <Card>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <Input
            placeholder="Search invoice ID or client..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <Select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            options={['All', 'Paid', 'Pending', 'Overdue', 'Draft']}
          />
        </div>
      </Card>

      <Table
        columns={columns}
        data={filteredRecords}
        emptyMessage="No invoices match your current filters."
      />

      <Modal
        isOpen={Boolean(selectedInvoice)}
        onClose={() => setSelectedInvoice(null)}
        title={`Invoice ${selectedInvoice?.id?.toUpperCase() || ''}`}
        footer={
          <Button variant="secondary" onClick={() => setSelectedInvoice(null)}>
            Close
          </Button>
        }
      >
        {selectedInvoice && (
          <div className="grid grid-cols-2 gap-3 rounded-lg border border-zinc-800 bg-zinc-950 p-4 text-xs">
            <div>
              <p className="text-zinc-500">Client</p>
              <p className="mt-0.5 font-medium text-zinc-200">
                {clientMap[selectedInvoice.clientId]?.company}
              </p>
            </div>
            <div>
              <p className="text-zinc-500">Amount</p>
              <p className="mt-0.5 text-sm font-semibold text-zinc-100">
                {formatCurrency(selectedInvoice.amount, selectedInvoice.currency)}
              </p>
            </div>
            <div>
              <p className="text-zinc-500">Status</p>
              <div className="mt-1">
                <Badge>{selectedInvoice.status}</Badge>
              </div>
            </div>
            <div>
              <p className="text-zinc-500">Due Date</p>
              <p className="mt-0.5 font-medium text-zinc-200">
                {selectedInvoice.dueDate}
              </p>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}