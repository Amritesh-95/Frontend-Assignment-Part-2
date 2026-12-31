import React, { useMemo, useState } from 'react';
import { salesDeals, clients } from '../data/mockData';
import {
  Avatar,
  Badge,
  Card,
  Input,
  Select,
  StatCard,
  Table,
} from '../components/ui';

const formatCurrency = (amount) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);

export default function Sales() {
  const [search, setSearch] = useState('');
  const [stageFilter, setStageFilter] = useState('All');

  const clientMap = useMemo(() => {
    const map = {};
    clients.forEach((c) => {
      map[c.id] = c;
    });
    return map;
  }, []);

  const filteredDeals = useMemo(() => {
    return salesDeals.filter((deal) => {
      const client = clientMap[deal.clientId];
      const matchesSearch =
        deal.title.toLowerCase().includes(search.toLowerCase()) ||
        deal.owner.toLowerCase().includes(search.toLowerCase()) ||
        (client?.company || '').toLowerCase().includes(search.toLowerCase());
      const matchesStage = stageFilter === 'All' || deal.stage === stageFilter;
      return matchesSearch && matchesStage;
    });
  }, [search, stageFilter, clientMap]);

  const stats = useMemo(() => {
    const totalPipeline = salesDeals.reduce((acc, d) => acc + d.value, 0);
    const won = salesDeals
      .filter((d) => d.stage === 'Closed Won')
      .reduce((acc, d) => acc + d.value, 0);
    const negotiation = salesDeals
      .filter((d) => d.stage === 'Negotiation')
      .reduce((acc, d) => acc + d.value, 0);
    return {
      totalPipeline,
      won,
      negotiation,
      dealsCount: salesDeals.length,
    };
  }, []);

  const columns = [
    {
      key: 'title',
      label: 'Deal',
      render: (row) => (
        <div>
          <p className="font-medium text-zinc-100">{row.title}</p>
          <p className="text-xs text-zinc-500">
            {clientMap[row.clientId]?.company || 'Unknown Client'}
          </p>
        </div>
      ),
    },
    {
      key: 'value',
      label: 'Value',
      render: (row) => (
        <span className="font-semibold text-zinc-100">
          {formatCurrency(row.value)}
        </span>
      ),
    },
    {
      key: 'stage',
      label: 'Stage',
      render: (row) => <Badge>{row.stage}</Badge>,
    },
    {
      key: 'owner',
      label: 'Owner',
      render: (row) => (
        <div className="flex items-center gap-2">
          <Avatar name={row.owner} size="sm" />
          <span className="text-zinc-300">{row.owner}</span>
        </div>
      ),
    },
    {
      key: 'expectedClose',
      label: 'Expected Close',
      render: (row) => (
        <span className="text-zinc-300">{row.expectedClose}</span>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-zinc-100">
          Sales
        </h1>
        <p className="text-sm text-zinc-400">
          Track deal values, pipeline stages, and expected close dates.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard label="Pipeline Value" value={formatCurrency(stats.totalPipeline)} hint={`${stats.dealsCount} total deals`} />
        <StatCard label="Closed Won" value={formatCurrency(stats.won)} hint="Secured revenue" />
        <StatCard label="In Negotiation" value={formatCurrency(stats.negotiation)} hint="Closing soon" />
        <StatCard label="Open Deals" value={salesDeals.filter((d) => d.stage !== 'Closed Won').length} hint="Active opportunities" />
      </div>

      <Card>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <Input
            placeholder="Search deal, client, or owner..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <Select
            value={stageFilter}
            onChange={(e) => setStageFilter(e.target.value)}
            options={['All', 'Discovery', 'Proposal', 'Negotiation', 'Closed Won']}
          />
        </div>
      </Card>

      <Table
        columns={columns}
        data={filteredDeals}
        emptyMessage="No deals match your current filters."
      />
    </div>
  );
}