"use client";

import { useState } from "react";
import Link from 'next/link';

const sampleStats = {
  totalUsers: 1240,
  activeStudents: 312,
  diaryEntries: 1845,
  mockPractised: 762,
  cpdRecords: 958,
};

const samplePathways = [
  { name: "Built Environment (Commercial)", count: 340 },
  { name: "Valuation", count: 280 },
  { name: "Property Management", count: 180 },
  { name: "Rural", count: 120 },
];

const topCompetencies = [
  { name: "Valuation - Market Knowledge", count: 420 },
  { name: "Ethics & Professionalism", count: 385 },
  { name: "Contract Practice", count: 300 },
  { name: "Inspection & Reporting", count: 270 },
];

const sampleUsers = [
  { id: 1, name: "Alex Morgan", email: "alex@example.com", pathway: "Valuation", status: "Active" },
  { id: 2, name: "Priya Shah", email: "priya@example.com", pathway: "Property Management", status: "Active" },
  { id: 3, name: "Sam Carter", email: "sam@example.com", pathway: "Built Environment (Commercial)", status: "Inactive" },
];

export default function AdminPage() {
  const [stats] = useState(sampleStats);
  const [pathways] = useState(samplePathways);
  const [competencies] = useState(topCompetencies);
  const [users] = useState(sampleUsers);

  return (
    <div className="min-h-screen bg-gray-50 p-6 text-slate-900">
      <div className="container mx-auto">
        <header className="mb-6">
          <h1 className="text-2xl font-semibold">Admin dashboard</h1>
          <p className="mt-1 text-sm text-slate-600">Overview of platform activity and management quick links (frontend-only).</p>
        </header>

        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="card">
            <div className="text-sm muted">Total users</div>
            <div className="mt-2 text-2xl font-bold">{stats.totalUsers}</div>
          </div>
          <div className="card">
            <div className="text-sm muted">Active students</div>
            <div className="mt-2 text-2xl font-bold">{stats.activeStudents}</div>
          </div>
          <div className="card">
            <div className="text-sm muted">Diary entries</div>
            <div className="mt-2 text-2xl font-bold">{stats.diaryEntries}</div>
          </div>
          <div className="card">
            <div className="text-sm muted">Mock questions practised</div>
            <div className="mt-2 text-2xl font-bold">{stats.mockPractised}</div>
          </div>
        </section>

        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-6">
            <section className="rounded-lg bg-white p-6 shadow">
              <h2 className="text-lg font-semibold">Pathways selected</h2>
              <p className="mt-1 text-sm text-slate-600">Distribution of selected pathways (top entries).</p>
              <table className="mt-4 w-full table-auto text-sm">
                <thead>
                  <tr className="text-left text-slate-500">
                    <th className="pb-2">Pathway</th>
                    <th className="pb-2">Users</th>
                  </tr>
                </thead>
                <tbody>
                  {pathways.map((p) => (
                    <tr key={p.name} className="border-t">
                      <td className="py-3">{p.name}</td>
                      <td className="py-3 font-medium">{p.count}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>

            <section className="rounded-lg bg-white p-6 shadow">
              <h2 className="text-lg font-semibold">Most studied competencies</h2>
              <p className="mt-1 text-sm text-slate-600">Competencies with highest study activity.</p>
              <table className="mt-4 w-full table-auto text-sm">
                <thead>
                  <tr className="text-left text-slate-500">
                    <th className="pb-2">Competency</th>
                    <th className="pb-2">Study count</th>
                  </tr>
                </thead>
                <tbody>
                  {competencies.map((c) => (
                    <tr key={c.name} className="border-t">
                      <td className="py-3">{c.name}</td>
                      <td className="py-3 font-medium">{c.count}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>

            <section className="rounded-lg bg-white p-6 shadow">
              <h2 className="text-lg font-semibold">Recent users</h2>
              <p className="mt-1 text-sm text-slate-600">Sample of recent sign-ups (frontend-only list).</p>
              <table className="mt-4 w-full table-auto text-sm">
                <thead>
                  <tr className="text-left text-slate-500">
                    <th className="pb-2">Name</th>
                    <th className="pb-2">Email</th>
                    <th className="pb-2">Pathway</th>
                    <th className="pb-2">Status</th>
                    <th className="pb-2">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((u) => (
                    <tr key={u.id} className="border-t">
                      <td className="py-3">{u.name}</td>
                      <td className="py-3 text-slate-600">{u.email}</td>
                      <td className="py-3">{u.pathway}</td>
                      <td className="py-3">{u.status}</td>
                      <td className="py-3">
                        <div className="flex gap-2">
                          <button className="rounded bg-amber-500 px-3 py-1 text-white text-xs">Edit</button>
                          <button className="rounded bg-red-600 px-3 py-1 text-white text-xs">Delete</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
          </div>

          <aside className="rounded-lg bg-white p-6 shadow space-y-6">
            <div>
              <h3 className="text-lg font-semibold">Quick metrics</h3>
              <ul className="mt-3 space-y-2 text-sm text-slate-600">
                <li>CPD records added: <span className="font-medium text-slate-800">{stats.cpdRecords}</span></li>
                <li>Mock questions practised: <span className="font-medium text-slate-800">{stats.mockPractised}</span></li>
                <li>Diary entries: <span className="font-medium text-slate-800">{stats.diaryEntries}</span></li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold">Management</h3>
              <p className="mt-1 text-sm text-slate-600">Frontend-only management sections below provide UI for future CRUD.</p>
            </div>

            <div className="grid gap-2">
              <Link href="/competencies" className="btn btn-ghost w-full text-left">Manage competencies</Link>
              <Link href="/admin" className="btn btn-ghost w-full text-left">Manage interview questions</Link>
              <Link href="/admin" className="btn btn-ghost w-full text-left">Manage study materials</Link>
              <Link href="/admin" className="btn btn-ghost w-full text-left">Manage users</Link>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
