import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

// This page requests the user collection once, then displays loading, error, or user cards.
export default function Users() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()
    async function loadUsers() {
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users', { signal: controller.signal })
        if (!response.ok) throw new Error('Could not load users. Please try again.')
        const data = await response.json()
        setUsers(data)
      } catch (err) {
        if (err.name !== 'AbortError') setError(err.message || 'Something went wrong.')
      } finally {
        if (!controller.signal.aborted) setLoading(false)
      }
    }
    loadUsers()
    return () => controller.abort()
  }, [])

  if (loading) return <p className="py-12 text-center text-slate-600">Loading users...</p>
  if (error) return <p role="alert" className="rounded-lg bg-red-50 p-4 text-red-700">{error}</p>

  return (
    <section>
      <p className="text-sm font-bold uppercase tracking-widest text-blue-700">API directory</p>
      <h1 className="mt-2 text-4xl font-extrabold text-slate-900">Users</h1>
      <p className="mt-3 text-slate-600">Select a user to view their full profile.</p>
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {users.map((user) => (
          <Link key={user.id} to={`/users/${user.id}`} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-blue-300 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-700">{user.name.charAt(0)}</div>
            <h2 className="mt-4 text-lg font-bold text-slate-900">{user.name}</h2>
            <p className="mt-1 break-all text-sm text-slate-600">{user.email}</p>
            <p className="mt-3 text-sm text-slate-500">{user.company.name}</p>
            <span className="mt-4 inline-block text-sm font-semibold text-blue-700">View profile →</span>
          </Link>
        ))}
      </div>
    </section>
  )
}
