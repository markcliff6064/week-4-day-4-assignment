import { NavLink, Outlet } from 'react-router-dom'

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About' },
  { to: '/projects', label: 'Projects' },
  { to: '/users', label: 'Users' },
  { to: '/search', label: 'Search' },
  { to: '/contact', label: 'Contact' },
]

// The layout keeps navigation and the footer in place while Outlet changes page content.
export default function Layout() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b border-slate-200 bg-white">
        <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-4" aria-label="Main navigation">
          <NavLink to="/" className="text-xl font-extrabold tracking-tight text-blue-700">Mark<span className="text-slate-800">.dev</span></NavLink>
          <div className="flex flex-wrap gap-1">
            {links.map((link) => (
              <NavLink key={link.to} to={link.to} end={link.end} className={({ isActive }) => `rounded-lg px-3 py-2 text-sm font-medium transition ${isActive ? 'bg-blue-50 text-blue-700 underline decoration-2 underline-offset-4' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'}`}>
                {link.label}
              </NavLink>
            ))}
          </div>
        </nav>
      </header>
      <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-10">
        <Outlet />
      </main>
      <footer className="mt-12 bg-slate-900 px-5 py-6 text-center text-sm text-slate-300">
        <p>© {new Date().getFullYear()} Mark.dev. Built with React, React Router and Tailwind CSS.</p>
      </footer>
    </div>
  )
}
