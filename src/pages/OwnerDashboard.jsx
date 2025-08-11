import React, { useEffect, useState } from "react";
import { owner } from "../api/api.js";

export default function OwnerDashboard() {
  const [data, setData] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        const res = await owner.dashboard();
        setData(res.data);
      } catch (err) {
        alert("Failed to load owner dashboard");
      }
    })();
  }, []);

  if (!data) return <div className="p-6">Loading...</div>;

  return (
    <div className="p-6">
      <h1 className="text-2xl mb-4">Owner Dashboard</h1>
      {data.stores.length === 0 && <div>No stores assigned to you yet.</div>}
      <div className="space-y-4">
        {data.stores.map(s => (
          <div key={s.storeId} className="bg-white p-4 rounded shadow">
            <div className="flex justify-between">
              <div>
                <div className="text-lg font-semibold">{s.storeName}</div>
                <div className="text-sm text-gray-600">Avg rating: {s.avgRating ?? "—"} ({s.ratingsCount} ratings)</div>
              </div>
            </div>
            <div className="mt-3">
              <div className="font-semibold">Users who rated</div>
              {s.users.length === 0 && <div className="text-sm">No ratings yet</div>}
              <ul className="mt-2 space-y-2">
                {s.users.map(u=>(
                  <li key={u.userId} className="border p-2 rounded">
                    <div className="font-medium">{u.name} ({u.email})</div>
                    <div className="text-sm">Rating: {u.rating}</div>
                    <div className="text-sm text-gray-500">At: {new Date(u.ratedAt).toLocaleString()}</div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
