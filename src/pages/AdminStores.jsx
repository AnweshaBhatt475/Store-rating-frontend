import React, { useEffect, useState } from "react";
import { admin } from "../api";

export default function AdminStores() {
  const [stores, setStores] = useState([]);
  const [filter, setFilter] = useState({ name:"", email:"", address:"" });
  const [form, setForm] = useState({ name:"", email:"", address:"", ownerId: "" });

  const fetch = async () => {
    try {
      const res = await admin.stores(filter);
      setStores(res.data);
    } catch (err) {
      alert("Failed to load stores");
    }
  };

  useEffect(()=>{ fetch(); }, []);

  const createStore = async (e) => {
    e.preventDefault();
    try {
      await admin.createStore(form);
      alert("Store created");
      setForm({ name:"", email:"", address:"", ownerId: "" });
      fetch();
    } catch (err) {
      alert(err?.response?.data?.message || "Failed to create store");
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl mb-4">Admin - Stores</h1>

      <div className="mb-6">
        <h2 className="font-semibold">Create Store</h2>
        <form onSubmit={createStore} className="grid grid-cols-2 gap-2 mt-2 max-w-2xl">
          <input placeholder="Name" value={form.name} onChange={e=>setForm({...form, name: e.target.value})} className="border p-2"/>
          <input placeholder="Email" value={form.email} onChange={e=>setForm({...form, email: e.target.value})} className="border p-2"/>
          <input placeholder="Owner ID (optional)" value={form.ownerId} onChange={e=>setForm({...form, ownerId: e.target.value})} className="border p-2"/>
          <textarea placeholder="Address" value={form.address} onChange={e=>setForm({...form, address: e.target.value})} className="border p-2 col-span-2"/>
          <button className="bg-green-600 text-white btn col-span-2">Create Store</button>
        </form>
      </div>

      <div className="bg-white rounded shadow">
        <table className="w-full text-left">
          <thead><tr><th className="p-2">Name</th><th className="p-2">Email</th><th className="p-2">Address</th><th className="p-2">Avg Rating</th></tr></thead>
          <tbody>
            {stores.map(s => (
              <tr key={s.id} className="border-t">
                <td className="p-2">{s.name}</td>
                <td className="p-2">{s.email}</td>
                <td className="p-2">{s.address}</td>
                <td className="p-2">{s.avgRating ?? "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
