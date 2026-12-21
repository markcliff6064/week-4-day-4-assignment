import { useState } from 'react'

const initialForm = { name: '', email: '', subject: '', message: '' }

// This form stores field values and validation messages, then displays a success state on valid submit.
export default function Contact() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [touched, setTouched] = useState({})

  function validate(values) {
    const nextErrors = {}
    if (!values.name.trim()) nextErrors.name = 'Please enter your name.'
    if (!values.email.trim()) nextErrors.email = 'Please enter your email address.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) nextErrors.email = 'Please enter a valid email address.'
    if (!values.subject) nextErrors.subject = 'Please select a subject.'
    if (values.message.trim().length < 20) nextErrors.message = 'Message must be at least 20 characters.'
    return nextErrors
  }

  function handleChange(event) {
    const { name, value } = event.target
    const updated = { ...form, [name]: value }
    setForm(updated)
    if (touched[name]) setErrors(validate(updated))
    setSubmitted(false)
  }

  function handleBlur(event) {
    const { name } = event.target
    setTouched((previous) => ({ ...previous, [name]: true }))
    setErrors(validate(form))
  }

  function fieldClass(name) {
    const base = 'w-full rounded-lg border p-3 outline-none transition focus:ring-2 focus:ring-blue-500'
    if (errors[name] && touched[name]) return `${base} border-red-500 bg-red-50`
    if (touched[name] && !errors[name]) return `${base} border-green-500 bg-green-50/30`
    return `${base} border-slate-300 bg-white`
  }

  function handleSubmit(event) {
    event.preventDefault()
    const validationErrors = validate(form)
    setErrors(validationErrors)
    setTouched({ name: true, email: true, subject: true, message: true })
    if (Object.keys(validationErrors).length > 0) return
    console.log('Contact form submitted:', form)
    setSubmitted(true)
    setForm(initialForm)
    setErrors({})
    setTouched({})
  }

  return (
    <section className="mx-auto max-w-2xl">
      <div className="mb-7 text-center">
        <p className="text-sm font-bold uppercase tracking-widest text-blue-700">Get in touch</p>
        <h1 className="mt-2 text-4xl font-extrabold text-slate-900">Contact me</h1>
        <p className="mt-3 text-slate-600">Have a question or an idea? Send me a message.</p>
      </div>
      <form onSubmit={handleSubmit} noValidate className="rounded-2xl border border-slate-200 bg-white p-6 shadow-lg sm:p-9">
        {submitted && <p role="status" className="mb-6 rounded-lg border border-green-200 bg-green-50 p-4 text-sm font-medium text-green-800">Thanks for your message! We'll get back to you soon.</p>}
        <div className="mb-5">
          <label htmlFor="name" className="mb-2 block text-sm font-semibold text-slate-700">Name</label>
          <input id="name" name="name" type="text" value={form.name} onChange={handleChange} onBlur={handleBlur} className={fieldClass('name')} placeholder="Your full name" />
          {errors.name && touched.name && <p className="mt-1 text-sm text-red-600">{errors.name}</p>}
        </div>
        <div className="mb-5">
          <label htmlFor="email" className="mb-2 block text-sm font-semibold text-slate-700">Email</label>
          <input id="email" name="email" type="email" value={form.email} onChange={handleChange} onBlur={handleBlur} className={fieldClass('email')} placeholder="you@example.com" />
          {errors.email && touched.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}
        </div>
        <div className="mb-5">
          <label htmlFor="subject" className="mb-2 block text-sm font-semibold text-slate-700">Subject</label>
          <select id="subject" name="subject" value={form.subject} onChange={handleChange} onBlur={handleBlur} className={fieldClass('subject')}>
            <option value="">Choose a subject</option>
            <option>General Inquiry</option><option>Bug Report</option><option>Feature Request</option><option>Partnership</option>
          </select>
          {errors.subject && touched.subject && <p className="mt-1 text-sm text-red-600">{errors.subject}</p>}
        </div>
        <div className="mb-6">
          <label htmlFor="message" className="mb-2 block text-sm font-semibold text-slate-700">Message</label>
          <textarea id="message" name="message" rows="5" value={form.message} onChange={handleChange} onBlur={handleBlur} className={fieldClass('message')} placeholder="Write your message (at least 20 characters)" />
          <div className="mt-1 flex justify-between gap-3">
            {errors.message && touched.message ? <p className="text-sm text-red-600">{errors.message}</p> : <span />}
            <span className="text-xs text-slate-400">{form.message.length} characters</span>
          </div>
        </div>
        <button type="submit" className="w-full rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">Send message</button>
      </form>
    </section>
  )
}
