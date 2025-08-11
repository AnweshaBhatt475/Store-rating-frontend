import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { storeApi } from '../api/api'

export default function StoreDetail() {
  const { id } = useParams()
  const [store, setStore] = useState(null)
  const [rating, setRating] = useState(1)
  const [loading, setLoading] = useState(false)

  const fetch = async () => {
    try {
      const res = await storeApi.getStore(id)
      setStore(res.data)
      setRating(res.data.userRating ?? 1)
    } catch (err) {
      console.error(err)
    }
  }

  useEffect(() => { fetch() }, [id])

  const submit = async () => {
    try {
      setLoading(true)
      if (store.userRating) {
        await storeApi.updateRating(id, rating)
        alert('Rating updated')
      } else {
        await storeApi.submitRating(id, rating)
        alert('Rating submitted')
      }
      fetch()
    } catch (err) {
      alert(err.response?.data?.message || 'Failed')
    } finally { setLoading(false) }
  }

  if (!store) return <div>Loading...</div>

  return (
    <div className="bg-white p-6 rounded shadow max-w-2xl">
      <h2 className="text-xl font-semibold">{store.name}</h2>
      <p className="text-sm">{store.address}</p>

      <div className="mt-4">
        <div><strong>Average rating:</strong> {store.averageRating ?? 'N/A'}</div>
        <div><strong>Your rating:</strong> {store.userRating ?? 'Not rated'}</div>
      </div>

      <div className="mt-4">
        <label>Select rating (1-5)</label>
        <select value={rating} onChange={(e)=>setRating(Number(e.target.value))} className="border p-2">
          {[1,2,3,4,5].map(n => <option key={n} value={n}>{n}</option>)}
        </select>
      </div>

      <div className="mt-4">
        <button onClick={submit} disabled={loading} className="btn">
          {store.userRating ? 'Update Rating' : 'Submit Rating'}
        </button>
      </div>
    </div>
  )
}
