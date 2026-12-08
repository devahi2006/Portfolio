import { useRef, useState } from 'react'
import { Send } from 'lucide-react'
import { site } from '../data/site'

const emptyValues = { name: '', email: '', message: '' }

function validate(values) {
  const errors = {}
  if (!values.name.trim()) errors.name = 'Enter your name.'
  if (!values.email.trim()) {
    errors.email = 'Enter your email address.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) {
    errors.email = 'Enter a valid email address, like name@company.com.'
  }
  if (!values.message.trim()) {
    errors.message = 'Write a short message.'
  } else if (values.message.trim().length < 20) {
    errors.message = 'Add a little more detail (at least 20 characters).'
  }
  return errors
}

function Field({ id, label, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-sm text-red-600 dark:text-red-400">
          {error}
        </p>
      )}
    </div>
  )
}

const inputClass =
  'w-full rounded-xl border bg-canvas px-4 py-3 text-base transition-colors placeholder:text-muted/70 focus:border-accent'

export default function ContactForm() {
  const formRef = useRef(null)
  const [values, setValues] = useState(emptyValues)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const update = (e) => {
    const { name, value } = e.target
    setSent(false)
    setValues((v) => ({ ...v, [name]: value }))
    // Clear a field's error as soon as the visitor starts fixing it.
    if (errors[name]) setErrors((err) => ({ ...err, [name]: undefined }))
  }

  const checkField = (e) => {
    const { name } = e.target
    const found = validate(values)[name]
    setErrors((err) => ({ ...err, [name]: found }))
  }

  const submit = (e) => {
    e.preventDefault()
    const found = validate(values)
    setErrors(found)
    const firstInvalid = Object.keys(found)[0]
    if (firstInvalid) {
      formRef.current.elements[firstInvalid]?.focus()
      return
    }
    // No backend needed: this opens the visitor's email app with the message filled in.
    const subject = encodeURIComponent(`Portfolio message from ${values.name.trim()}`)
    const body = encodeURIComponent(`${values.message.trim()}\n\nFrom: ${values.name.trim()} (${values.email.trim()})`)
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`
    setSent(true)
  }

  const fieldProps = (name) => ({
    id: name,
    name,
    value: values[name],
    onChange: update,
    onBlur: checkField,
    'aria-invalid': errors[name] ? 'true' : 'false',
    'aria-describedby': errors[name] ? `${name}-error` : undefined,
    className: `${inputClass} ${errors[name] ? 'border-red-500' : 'border-line'}`,
  })

  return (
    <form ref={formRef} onSubmit={submit} noValidate className="space-y-5 rounded-3xl border border-line bg-surface p-6 sm:p-8">
      <Field id="name" label="Your name" error={errors.name}>
        <input type="text" autoComplete="name" {...fieldProps('name')} />
      </Field>
      <Field id="email" label="Your email" error={errors.email}>
        <input type="email" autoComplete="email" {...fieldProps('email')} />
      </Field>
      <Field id="message" label="Message" error={errors.message}>
        <textarea rows={5} {...fieldProps('message')} />
      </Field>

      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" className="btn btn-primary">
          <Send size={16} aria-hidden="true" />
          Send message
        </button>
        <p role="status" className="text-sm text-muted">
          {sent && 'Your email app should open with this message ready to send.'}
        </p>
      </div>
    </form>
  )
}
