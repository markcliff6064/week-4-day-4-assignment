const projects = [
  { name: 'CyberSafe', type: 'HTML & CSS', description: 'A digital safety awareness website explaining common online threats and practical safety habits.' },
  { name: 'WeatherNow', type: 'JavaScript & APIs', description: 'A weather dashboard concept for searching locations and displaying forecast information.' },
  { name: 'React User Directory', type: 'React & React Router', description: 'A directory that loads user information from a public API and provides individual profile pages.' },
]

// The project cards are rendered from an array so new portfolio projects are easy to add.
export default function Projects() {
  return (
    <section>
      <p className="text-sm font-bold uppercase tracking-widest text-blue-700">My work</p>
      <h1 className="mt-2 text-4xl font-extrabold text-slate-900">Projects</h1>
      <p className="mt-3 max-w-2xl text-slate-600">A few learning projects that demonstrate the skills I am developing.</p>
      <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <article key={project.name} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
            <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">{project.type}</span>
            <h2 className="mt-5 text-xl font-bold text-slate-900">{project.name}</h2>
            <p className="mt-3 leading-7 text-slate-600">{project.description}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
