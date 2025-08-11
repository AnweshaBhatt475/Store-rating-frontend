import React, { useEffect, useState } from "react";
import { admin } from "../api";
import { validateName, validateEmail, validatePassword, validateAddress } from "../helpers/validators";

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [filter, setFilter] = useState({ name:"", email:"", address:"", role:"" });
  const [form, setForm] = useState({ name:"", email:"", password:"", address:"", role:"user" });

  const fetch = async () => {
    try {
      const res = await admin.users(filter);
      setUsers(res.data);
    } catch (err) {
      alert("Failed to load users");
    }
  };

  useEffect(()=>{ fetch(); }, []);

  const search = async (e) => {
    e?.preventDefault();
    fetch();
  };

  const createUser = async (e) => {
    e.preventDefault();
    // validate
    const e1 = validateName(form.name) || validateEmail(form.email) || validatePassword(form.password) || validateAddress(form.address);
    if (e1) return alert(e1);
    try {
      await admin.createUser(form);
      alert("User created");
      setForm({ name:"", email:"", password:"", address:"", role:"user" });
      fetch();
    } catch (err) {
      alert(err?.response?.data?.message || "Failed to create");
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl mb-4">Admin - Users</h1>

      <form className="flex gap-2 mb-4" onSubmit={search}>
        <input placeholder="Name" value={filter.name} onChange={e=>setFilter({...filter, name: e.target.value})} className="border p-2"/>
        <input placeholder="Email" value={filter.email} onChange={e=>setFilter({...filter, email: e.target.value})} className="border p-2"/>
        <input placeholder="Address" value={filter.address} onChange={e=>setFilter({...filter, address: e.target.value})} className="border p-2"/>
        <select value={filter.role} onChange={e=>setFilter({...filter, role: e.target.value})} className="border p-2">
          <option value="">Any role</option>
          <option value="admin">Admin</option>
          <option value="user">User</option>
          <option value="owner">Owner</option>
        </select>
        <button className="bg-sky-600 text-white btn">Filter</button>
      </form>

      <div className="mb-6">
        <h2 className="font-semibold">Create User</h2>
        <form onSubmit={createUser} className="grid grid-cols-2 gap-2 mt-2 max-w-2xl">
          <input placeholder="Name" value={form.name} onChange={e=>setForm({...form, name: e.target.value})} className="border p-2"/>
          <input placeholder="Email" value={form.email} onChange={e=>setForm({...form, email: e.target.value})} className="border p-2"/>
          <input placeholder="Password" value={form.password} onChange={e=>setForm({...form, password: e.target.value})} className="border p-2"/>
          <input placeholder="Role" value={form.role} onChange={e=>setForm({...form, role: e.target.value})} className="border p-2"/>
          <textarea placeholder="Address" value={form.address} onChange={e=>setForm({...form, address: e.target.value})} className="border p-2 col-span-2"/>
          <button className="bg-green-600 text-white btn col-span-2">Create</button>
        </form>
      </div>

      <div className="bg-white rounded shadow">
        <table className="w-full text-left">
          <thead><tr><th className="p-2">Name</th><th className="p-2">Email</th><th className="p-2">Address</th><th className="p-2">Role</th></tr></thead>
          <tbody>
            {users.map(u => (
              <tr key={u.id} className="border-t">
                <td className="p-2">{u.name}</td>
                <td className="p-2">{u.email}</td>
                <td className="p-2">{u.address}</td>
                <td className="p-2">{u.role}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
