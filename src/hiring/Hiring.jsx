import React, { useMemo, useState } from 'react';
import { hiringCandidates } from '../data/mockData';
import {
  Avatar,
  Badge,
  Card,
  Input,
  Select,
  StatCard,
  Table,
} from '../components/ui';

export default function Hiring() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [stageFilter, setStageFilter] = useState('All');

  const stageOptions = useMemo(() => {
    const unique = Array.from(new Set(hiringCandidates.map((c) => c.stage)));
    return ['All', ...unique];
  }, []);

  const filteredCandidates = useMemo(() => {
    return hiringCandidates.filter((cand) => {
      const matchesSearch =
        cand.name.toLowerCase().includes(search.toLowerCase()) ||
        cand.role.toLowerCase().includes(search.toLowerCase());
      const matchesStatus =
        statusFilter === 'All' || cand.status === statusFilter;
      const matchesStage = stageFilter === 'All' || cand.stage === stageFilter;
      return matchesSearch && matchesStatus && matchesStage;
    });
  }, [search, statusFilter, stageFilter]);

  const stats = useMemo(() => {
    return {
      total: hiringCandidates.length,
      active: hiringCandidates.filter((c) => c.status === 'Active').length,
      finalRound: hiringCandidates.filter((c) =>
        ['Final Interview', 'Offer Sent'].includes(c.stage)
      ).length,
      onHold: hiringCandidates.filter((c) => c.status === 'On Hold').length,
    };
  }, []);

  const columns = [
    {
      key: 'name',
      label: 'Candidate',
      render: (row) => (
        <div className="flex items-center gap-3">
          <Avatar name={row.name} size="sm" />
          <div>
            <p className="font-medium text-zinc-100">{row.name}</p>
            <p className="text-xs text-zinc-500">{row.role}</p>
          </div>
        </div>
      ),
    },
    {
      key: 'stage',
      label: 'Stage',
      render: (row) => <Badge variant="info">{row.stage}</Badge>,
    },
    {
      key: 'status',
      label: 'Status',
      render: (row) => <Badge>{row.status}</Badge>,
    },
    {
      key: 'updatedAt',
      label: 'Last Updated',
      render: (row) => <span className="text-zinc-300">{row.updatedAt}</span>,
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-zinc-100">
          Hiring
        </h1>
        <p className="text-sm text-zinc-400">
          Review active candidates, interview stages, and recent updates.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard label="Candidates" value={stats.total} hint="Total pipeline" />
        <StatCard label="Active" value={stats.active} hint="In process" />
        <StatCard label="Final / Offer" value={stats.finalRound} hint="Near close" />
        <StatCard label="On Hold" value={stats.onHold} hint="Paused review" />
      </div>

      <Card>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <Input
            placeholder="Search candidate or role..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <Select
            value={stageFilter}
            onChange={(e) => setStageFilter(e.target.value)}
            options={stageOptions}
          />
          <Select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            options={['All', 'Active', 'On Hold', 'Rejected']}
          />
        </div>
      </Card>

      <Table
        columns={columns}
        data={filteredCandidates}
        emptyMessage="No candidates match your current filters."
      />
    </div>
  );
}