// A short biography for the About route; edit the wording to match your own experience.
export default function About() {
  return (
    <section className="mx-auto max-w-3xl">
      <p className="text-sm font-bold uppercase tracking-widest text-blue-700">About me</p>
      <h1 className="mt-2 text-4xl font-extrabold text-slate-900">Hello, I’m Mark Mukami.</h1>
      <div className="mt-6 space-y-4 text-lg leading-8 text-slate-600">
        <p>I am studying Software and AI Engineering and building my skills through practical projects.</p>
        <p>I am interested in creating useful, accessible web applications. I enjoy learning how interfaces work, solving problems, and improving my code one project at a time.</p>
        <p>This website is a learning project demonstrating React components, routing, API requests, forms, and responsive styling.</p>
      </div>
    </section>
  )
}
