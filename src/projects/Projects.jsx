import React, { useMemo, useState } from 'react';
import { projects, clients } from '../data/mockData';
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

export default function Projects({ role }) {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [priorityFilter, setPriorityFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const clientMap = useMemo(() => {
    const map = {};
    clients.forEach((c) => {
      map[c.id] = c;
    });
    return map;
  }, []);

  const filteredProjects = useMemo(() => {
    return projects.filter((item) => {
      const client = clientMap[item.clientId];
      const matchesSearch =
        item.title.toLowerCase().includes(search.toLowerCase()) ||
        item.owner.toLowerCase().includes(search.toLowerCase()) ||
        (client?.company || '').toLowerCase().includes(search.toLowerCase());
      const matchesStatus =
        statusFilter === 'All' || item.status === statusFilter;
      const matchesPriority =
        priorityFilter === 'All' || item.priority === priorityFilter;

      return matchesSearch && matchesStatus && matchesPriority;
    });
  }, [search, statusFilter, priorityFilter, clientMap]);

  const stats = useMemo(() => {
    const total = projects.length;
    const inProgress = projects.filter((p) => p.status === 'In Progress').length;
    const overdue = projects.filter((p) => p.status === 'Overdue').length;
    const done = projects.filter((p) => p.status === 'Done').length;
    return { total, inProgress, overdue, done };
  }, []);

  const columns = [
    {
      key: 'title',
      label: 'Project',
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
      key: 'status',
      label: 'Status',
      render: (row) => <Badge>{row.status}</Badge>,
    },
    {
      key: 'priority',
      label: 'Priority',
      render: (row) => <Badge>{row.priority}</Badge>,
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
          onClick={() => setSelectedProject(row)}
        >
          View
        </Button>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-zinc-100">
            Projects
          </h1>
          <p className="text-sm text-zinc-400">
            Track deliverables, owners, and upcoming deadlines across all clients.
          </p>
        </div>
        {role === 'admin' && (
          <Button
            onClick={() => {
              const urgentProject =
                projects.find((p) => p.status === 'Overdue') ||
                projects.find((p) => p.priority === 'Urgent') ||
                projects[0];
              setSelectedProject(urgentProject);
            }}
          >
            Inspect Urgent
          </Button>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard label="Total Projects" value={stats.total} hint="Across 10 clients" />
        <StatCard label="In Progress" value={stats.inProgress} hint="Active delivery" />
        <StatCard label="Overdue" value={stats.overdue} hint="Needs attention" />
        <StatCard label="Completed" value={stats.done} hint="Delivered" />
      </div>

      <Card>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <Input
            placeholder="Search project, client, or owner..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <Select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            options={['All', 'Planning', 'In Progress', 'Review', 'Overdue', 'Done']}
          />
          <Select
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
            options={['All', 'Urgent', 'High', 'Medium', 'Low']}
          />
        </div>
      </Card>

      <Table
        columns={columns}
        data={filteredProjects}
        emptyMessage="No projects match your current filters."
      />

      <Modal
        isOpen={Boolean(selectedProject)}
        onClose={() => setSelectedProject(null)}
        title={selectedProject?.title || 'Project Details'}
        footer={
          <Button variant="secondary" onClick={() => setSelectedProject(null)}>
            Close
          </Button>
        }
      >
        {selectedProject && (
          <div className="space-y-4">
            <p className="text-zinc-300">{selectedProject.description}</p>
            <div className="grid grid-cols-2 gap-3 rounded-lg border border-zinc-800 bg-zinc-950 p-3 text-xs">
              <div>
                <p className="text-zinc-500">Client</p>
                <p className="mt-0.5 font-medium text-zinc-200">
                  {clientMap[selectedProject.clientId]?.company}
                </p>
              </div>
              <div>
                <p className="text-zinc-500">Owner</p>
                <p className="mt-0.5 font-medium text-zinc-200">
                  {selectedProject.owner}
                </p>
              </div>
              <div>
                <p className="text-zinc-500">Status</p>
                <div className="mt-1">
                  <Badge>{selectedProject.status}</Badge>
                </div>
              </div>
              <div>
                <p className="text-zinc-500">Due Date</p>
                <p className="mt-0.5 font-medium text-zinc-200">
                  {selectedProject.dueDate}
                </p>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}