import React, { useState } from 'react'

const API_URL = 'https://vernanbackend.ezlab.in/api/contact-us/'

export default function ContactForm(){
  const [form, setForm] = useState({ name:'', email:'', phone:'', message:'' })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState('')

  function validate(){
    const e = {}
    if(!form.name.trim()) e.name = 'Name is required'
    if(!form.email.trim()) e.email = 'Email is required'
    else {
      const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if(!re.test(form.email)) e.email = 'Enter a valid email'
    }
    if(!form.phone.trim()) e.phone = 'Phone is required'
    else {
      const digits = form.phone.replace(/\D/g,'')
      if(digits.length < 7) e.phone = 'Enter a valid phone number'
    }
    if(!form.message.trim()) e.message = 'Message is required'
    return e
  }

  async function handleSubmit(e){
    e.preventDefault()
    setSuccess('')
    const v = validate()
    setErrors(v)
    if(Object.keys(v).length) return

    setLoading(true)
    try{
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if(res.ok){
        setSuccess('Form Submitted')
        setForm({ name:'', email:'', phone:'', message:'' })
        setErrors({})
      } else {
        const text = await res.text()
        setErrors({ api: 'Submission failed: ' + (text || res.status) })
      }
    } catch(err){
      setErrors({ api: 'Network error: ' + err.message })
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {success && <div className="rounded-md bg-green-50 border border-green-200 text-green-800 px-4 py-2">{success}</div>}
      {errors.api && <div className="rounded-md bg-red-50 border border-red-200 text-red-800 px-4 py-2">{errors.api}</div>}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-1">Name</label>
          <input value={form.name} onChange={e=>setForm({...form, name:e.target.value})} className={`w-full rounded-lg border px-4 py-2 focus:outline-none focus:ring-2 ${errors.name ? 'border-red-300 ring-red-200' : 'border-gray-200 ring-indigo-200'}`} />
          {errors.name && <p className="text-sm text-red-600 mt-1">{errors.name}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Email</label>
          <input value={form.email} onChange={e=>setForm({...form, email:e.target.value})} className={`w-full rounded-lg border px-4 py-2 focus:outline-none focus:ring-2 ${errors.email ? 'border-red-300 ring-red-200' : 'border-gray-200 ring-indigo-200'}`} />
          {errors.email && <p className="text-sm text-red-600 mt-1">{errors.email}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Phone</label>
          <input value={form.phone} onChange={e=>setForm({...form, phone:e.target.value})} className={`w-full rounded-lg border px-4 py-2 focus:outline-none focus:ring-2 ${errors.phone ? 'border-red-300 ring-red-200' : 'border-gray-200 ring-indigo-200'}`} />
          {errors.phone && <p className="text-sm text-red-600 mt-1">{errors.phone}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Message</label>
          <textarea value={form.message} onChange={e=>setForm({...form, message:e.target.value})} rows="3" className={`w-full rounded-lg border px-4 py-2 focus:outline-none focus:ring-2 ${errors.message ? 'border-red-300 ring-red-200' : 'border-gray-200 ring-indigo-200'}`} />
          {errors.message && <p className="text-sm text-red-600 mt-1">{errors.message}</p>}
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button type="submit" disabled={loading} className="bg-indigo-600 text-white px-6 py-2 rounded-lg font-semibold disabled:opacity-60">
          {loading ? 'Submitting...' : 'Submit'}
        </button>
        <button type="button" onClick={()=>{setForm({name:'',email:'',phone:'',message:''}); setErrors({}); setSuccess('')}} className="text-sm text-gray-600 hover:underline">Reset</button>
      </div>
    </form>
  )
}
