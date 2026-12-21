import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'

const searchableItems = [
  'React components and props', 'React Router navigation', 'JavaScript fundamentals',
  'HTML page structure', 'CSS responsive design', 'Fetching data from an API',
  'Tailwind CSS utility classes', 'React useState hook',
]

// useSearchParams keeps the search term in the URL so a filtered search can be shared.
export default function Search() {
  const [searchParams, setSearchParams] = useSearchParams()
  const query = searchParams.get('q') || ''
  const [inputValue, setInputValue] = useState(query)

  useEffect(() => setInputValue(query), [query])

  function updateSearch(value) {
    setInputValue(value)
    if (value.trim()) setSearchParams({ q: value })
    else setSearchParams({})
  }

  const results = searchableItems.filter((item) => item.toLowerCase().includes(query.toLowerCase()))

  return (
    <section className="mx-auto max-w-2xl">
      <p className="text-sm font-bold uppercase tracking-widest text-blue-700">Bonus challenge</p>
      <h1 className="mt-2 text-4xl font-extrabold text-slate-900">Search learning topics</h1>
      <p className="mt-3 text-slate-600">Type a topic. The search term is saved in the URL, so you can share the results.</p>
      <label htmlFor="search" className="mb-2 mt-7 block text-sm font-semibold text-slate-700">Search topics</label>
      <input id="search" type="search" value={inputValue} onChange={(event) => updateSearch(event.target.value)} placeholder="Try react..." className="w-full rounded-lg border border-slate-300 bg-white p-3 outline-none focus:ring-2 focus:ring-blue-500" />
      <p className="mt-3 text-sm text-slate-500">URL query: <code className="rounded bg-slate-100 px-2 py-1">{query ? `?q=${query}` : 'No query'}</code></p>
      <div className="mt-6 space-y-3">
        {results.length ? results.map((item) => <div key={item} className="rounded-lg border border-slate-200 bg-white p-4 text-slate-700">{item}</div>) : <p className="rounded-lg bg-amber-50 p-4 text-amber-800">No matching topics found.</p>}
      </div>
    </section>
  )
}
