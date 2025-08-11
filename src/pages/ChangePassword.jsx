import React, { useState } from "react";
import { auth } from "../api";
import { validatePassword } from "../helpers/validators";

export default function ChangePassword() {
  const [form, setForm] = useState({ oldPassword: "", newPassword: "" });

  const submit = async (e) => {
    e.preventDefault();
    const err = validatePassword(form.newPassword);
    if (err) return alert(err);
    try {
      await auth.changePassword(form);
      alert("Password changed");
      setForm({ oldPassword: "", newPassword: "" });
    } catch (err) {
      alert(err?.response?.data?.message || "Failed");
    }
  };

  return (
    <div className="p-6 max-w-md">
      <h2 className="text-xl mb-3">Change Password</h2>
      <form onSubmit={submit}>
        <input type="password" placeholder="Old password" value={form.oldPassword} onChange={e=>setForm({...form, oldPassword: e.target.value})} className="border p-2 w-full mb-2"/>
        <input type="password" placeholder="New password" value={form.newPassword} onChange={e=>setForm({...form, newPassword: e.target.value})} className="border p-2 w-full mb-2"/>
        <button className="bg-sky-600 text-white btn">Update Password</button>
      </form>
    </div>
  );
}
