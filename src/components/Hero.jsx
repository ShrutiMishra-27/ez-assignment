import React from 'react'

export default function Hero(){
  return (
    <section id="home" className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 text-white">
      <div className="max-w-6xl mx-auto px-6 py-20 md:py-32 flex flex-col md:flex-row items-center gap-8">
        <div className="flex-1">
          <h2 className="text-3xl md:text-5xl font-extrabold leading-tight mb-4">Design-driven front-end<br/>for delightful experiences</h2>
          <p className="text-indigo-100 max-w-xl mb-8">This is a recreated home page based on the provided Figma. Focused on responsive layout, clean UI, and a working contact form that submits to the provided API endpoint.</p>
          <div className="flex gap-4">
            <a href="#contact" className="inline-block bg-white text-indigo-600 px-6 py-3 rounded-lg font-semibold shadow hover:scale-105 transform transition">Contact Us</a>
            <a href="#services" className="inline-block border border-white px-6 py-3 rounded-lg opacity-90 hover:opacity-100 transition">Our Services</a>
          </div>
        </div>

        <div className="flex-1">
          <div className="rounded-2xl bg-white/10 p-6 md:p-10 backdrop-blur-sm">
            <div className="w-full h-48 md:h-64 rounded-xl bg-white/5 flex items-center justify-center text-white/80">
              Illustration
            </div>

            <h3 className="text-xl font-bold mt-6 mb-2">Quick preview</h3>
            <ul className="space-y-3 text-indigo-100">
              <li>Responsive layout (mobile, tablet, desktop)</li>
              <li>TailwindCSS utility-first styling</li>
              <li>Contact form with validation and API integration</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
