import React, { useEffect, useState } from "react";
import { admin } from "../api";
import { getAuth } from "../auth";

export default function Dashboard() {
  const { role } = getAuth();
  const [stats, setStats] = useState(null);

  useEffect(() => {
    if (role === "admin") {
      admin.dashboard().then(r => setStats(r.data)).catch(() => {});
    }
  }, [role]);

  return (
    <div className="p-6">
      <h1 className="text-2xl mb-4">Dashboard</h1>
      <p>Role: <strong>{role}</strong></p>

      {role === "admin" && stats && (
        <div className="grid grid-cols-3 gap-4 mt-4">
          <div className="p-4 bg-white rounded shadow">
            <div className="text-sm">Total Users</div>
            <div className="text-2xl font-semibold">{stats.totalUsers}</div>
          </div>
          <div className="p-4 bg-white rounded shadow">
            <div className="text-sm">Total Stores</div>
            <div className="text-2xl font-semibold">{stats.totalStores}</div>
          </div>
          <div className="p-4 bg-white rounded shadow">
            <div className="text-sm">Total Ratings</div>
            <div className="text-2xl font-semibold">{stats.totalRatings}</div>
          </div>
        </div>
      )}

      {role === "owner" && (
        <p className="mt-4">Open Owner Dashboard from nav to view your store ratings.</p>
      )}

      {role === "user" && (
        <p className="mt-4">Visit <strong>Stores</strong> to submit or modify ratings.</p>
      )}
    </div>
  );
}
