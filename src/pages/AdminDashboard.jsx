import React, { useEffect, useState } from 'react'
import { adminApi } from '../api/api'

export default function AdminDashboard() {
  const [stats, setStats] = useState({})
  const [users, setUsers] = useState([])
  const [stores, setStores] = useState([])
  const [userQuery, setUserQuery] = useState('')
  const [storeQuery, setStoreQuery] = useState('')

  const fetchStats = async () => {
    const res = await adminApi.stats()
    setStats(res.data)
  }

  const fetchUsers = async () => {
    const res = await adminApi.listUsers({ q: userQuery })
    setUsers(res.data)
  }

  const fetchStores = async () => {
    const res = await adminApi.listStores({ q: storeQuery })
    setStores(res.data)
  }

  useEffect(() => {
    fetchStats()
    fetchUsers()
    fetchStores()
  }, [])

  return (
    <div className="space-y-6">
      <h2 className="text-2xl">Admin Dashboard</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 bg-white rounded shadow">
          <h3>Total users</h3>
          <p className="text-2xl font-bold">{stats.totalUsers ?? 0}</p>
        </div>
        <div className="p-4 bg-white rounded shadow">
          <h3>Total stores</h3>
          <p className="text-2xl font-bold">{stats.totalStores ?? 0}</p>
        </div>
        <div className="p-4 bg-white rounded shadow">
          <h3>Total ratings</h3>
          <p className="text-2xl font-bold">{stats.totalRatings ?? 0}</p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white p-4 rounded shadow">
          <h3 className="font-semibold">Users</h3>
          <input placeholder="Search name/email/address/role" value={userQuery} onChange={(e)=>setUserQuery(e.target.value)} className="border p-2 w-full mb-2"/>
          <button className="btn mb-3" onClick={fetchUsers}>Search</button>
          <div>
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left">
                  <th>Name</th><th>Email</th><th>Address</th><th>Role</th>
                </tr>
              </thead>
              <tbody>
                {users.map(u => (
                  <tr key={u.id}>
                    <td>{u.name}</td>
                    <td>{u.email}</td>
                    <td>{u.address}</td>
                    <td>{u.role}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-white p-4 rounded shadow">
          <h3 className="font-semibold">Stores</h3>
          <input placeholder="Search name/address" value={storeQuery} onChange={(e)=>setStoreQuery(e.target.value)} className="border p-2 w-full mb-2"/>
          <button className="btn mb-3" onClick={fetchStores}>Search</button>
          <div>
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left">
                  <th>Name</th><th>Email</th><th>Address</th><th>Rating</th>
                </tr>
              </thead>
              <tbody>
                {stores.map(s => (
                  <tr key={s.id}>
                    <td>{s.name}</td>
                    <td>{s.email}</td>
                    <td>{s.address}</td>
                    <td>{s.averageRating ?? 'N/A'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

    </div>
  )
}
