import React from 'react'

const cards = [
  {title:'UI / UX Design', desc:'Pixel-perfect interfaces with user-centered design.'},
  {title:'Frontend Development', desc:'React.js, Next.js — fast, accessible, maintainable.'},
  {title:'Performance Optimization', desc:'Faster load times and better Core Web Vitals.'},
  {title:'API Integration', desc:'Secure API integration with robust validations.'},
  {title:'Responsive Layouts', desc:'Designs that adapt to every screen size.'},
  {title:'Accessibility', desc:'A11y best practices baked into the UI.'},
]

export default function Services(){
  return (
    <section id="services">
      <div className="text-center mb-10">
        <h3 className="text-xl font-semibold">Our Services</h3>
        <p className="text-gray-500 mt-2">End-to-end front-end services to ship delightful web experiences.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {cards.map((c, idx)=>(
          <div key={idx} className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition transform hover:-translate-y-1">
            <div className="w-12 h-12 rounded-lg bg-indigo-50 flex items-center justify-center font-bold text-indigo-600 mb-4">{idx+1}</div>
            <h4 className="font-semibold mb-2">{c.title}</h4>
            <p className="text-gray-500 text-sm">{c.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
