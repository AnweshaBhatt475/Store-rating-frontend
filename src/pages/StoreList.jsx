import React, { useEffect, useState } from 'react'
import { storeApi } from '../api/api'
import { Link } from 'react-router-dom'

export default function StoreList() {
  const [stores, setStores] = useState([])
  const [q, setQ] = useState('')
  const [addressQ, setAddressQ] = useState('')

  const fetchStores = async () => {
    try {
      const res = await storeApi.listStores({ q, address: addressQ })
      setStores(res.data)
    } catch (err) {
      console.error(err)
    }
  }

  useEffect(() => { fetchStores() }, []) // initial load

  const onSearch = async (e) => {
    e.preventDefault()
    fetchStores()
  }

  return (
    <div className="mt-6">
      <h2 className="text-2xl mb-4">Stores</h2>

      <form onSubmit={onSearch} className="flex gap-2 mb-4">
        <input value={q} onChange={(e)=>setQ(e.target.value)} placeholder="Search name" className="border p-2"/>
        <input value={addressQ} onChange={(e)=>setAddressQ(e.target.value)} placeholder="Search address" className="border p-2"/>
        <button className="btn">Search</button>
      </form>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {stores.map(s => (
          <div key={s.id} className="bg-white p-4 rounded shadow">
            <h3 className="font-semibold">{s.name}</h3>
            <p className="text-sm">{s.address}</p>
            <div className="mt-2">
              <strong>Overall rating:</strong> {s.averageRating ?? 'N/A'}
            </div>
            <div className="mt-2">
              <strong>Your rating:</strong> {s.userRating ?? 'Not rated'}
            </div>
            <div className="mt-3 flex gap-2">
              <Link to={`/stores/${s.id}`} className="btn text-sm">View / Rate</Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
