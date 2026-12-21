import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'

// useParams reads the selected user's ID from the URL; the effect loads that user's record.
export default function UserDetails() {
  const { id } = useParams()
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()
    async function loadUser() {
      setLoading(true)
      setUser(null)
      setError('')
      try {
        const response = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`, { signal: controller.signal })
        if (!response.ok) throw new Error('User not found.')
        const data = await response.json()
        if (!data || !data.id) throw new Error('User not found.')
        setUser(data)
      } catch (err) {
        if (err.name !== 'AbortError') setError(err.message || 'Unable to load this user.')
      } finally {
        if (!controller.signal.aborted) setLoading(false)
      }
    }
    loadUser()
    return () => controller.abort()
  }, [id])

  if (loading) return <p className="py-12 text-center text-slate-600">Loading user details...</p>
  if (error) return <div><p role="alert" className="mb-5 rounded-lg bg-red-50 p-4 text-red-700">{error}</p><Link to="/users" className="font-semibold text-blue-700 hover:underline">← Back to Users</Link></div>

  const details = [
    ['Username', user.username], ['Email', user.email], ['Phone', user.phone],
    ['Website', user.website], ['Company', user.company.name],
    ['Address', `${user.address.street}, ${user.address.city}`],
  ]

  return (
    <section className="mx-auto max-w-2xl">
      <Link to="/users" className="font-semibold text-blue-700 hover:underline">← Back to Users</Link>
      <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-7 shadow-sm sm:p-9">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 text-2xl font-extrabold text-blue-700">{user.name.charAt(0)}</div>
        <h1 className="mt-4 text-3xl font-extrabold text-slate-900">{user.name}</h1>
        <div className="mt-7 divide-y divide-slate-100">
          {details.map(([label, value]) => <div key={label} className="grid gap-1 py-3 sm:grid-cols-3"><span className="text-sm font-semibold text-slate-500">{label}</span><span className="break-words text-slate-800 sm:col-span-2">{value}</span></div>)}
        </div>
      </div>
    </section>
  )
}
