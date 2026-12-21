import { Link } from 'react-router-dom'

// This page catches URLs that do not match any route and offers a way back home.
export default function NotFound() {
  return (
    <section className="py-16 text-center">
      <p className="text-7xl font-black text-blue-700">404</p>
      <h1 className="mt-4 text-3xl font-extrabold text-slate-900">Page Not Found</h1>
      <p className="mt-3 text-slate-600">Sorry, the page you are looking for does not exist.</p>
      <Link to="/" className="mt-7 inline-block rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700">Go Home</Link>
    </section>
  )
}
