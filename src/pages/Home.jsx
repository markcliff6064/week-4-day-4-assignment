import { Link } from 'react-router-dom'

// This page introduces the demo site and links visitors to its main sections.
export default function Home() {
  return (
    <section className="rounded-3xl bg-gradient-to-br from-blue-700 to-indigo-800 px-7 py-16 text-white sm:px-12">
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-blue-200">Week 4 · Day 4</p>
      <h1 className="max-w-3xl text-4xl font-extrabold leading-tight sm:text-5xl">Building modern experiences with React Router</h1>
      <p className="mt-5 max-w-2xl text-lg leading-8 text-blue-100">Welcome! Explore my profile, projects, a user directory powered by an API, and a working contact form.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link to="/projects" className="rounded-lg bg-white px-5 py-3 font-semibold text-blue-700 hover:bg-blue-50">View projects</Link>
        <Link to="/users" className="rounded-lg border border-blue-200 px-5 py-3 font-semibold text-white hover:bg-white/10">Explore users</Link>
      </div>
    </section>
  )
}
