import React from 'react'

export default function Header(){
  return (
    <header className="bg-white/80 backdrop-blur-sm sticky top-0 z-40">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-r from-indigo-500 to-pink-500 rounded-full flex items-center justify-center text-white font-bold">EZ</div>
          <div>
            <h1 className="text-lg font-semibold">EZ Labs</h1>
            <p className="text-xs text-gray-500">Frontend Assignment</p>
          </div>
        </div>

        <nav className="hidden md:flex gap-6 text-sm text-gray-600">
          <a href="#home" className="hover:text-gray-900">Home</a>
          <a href="#services" className="hover:text-gray-900">Services</a>
          <a href="#why" className="hover:text-gray-900">Why Us</a>
          <a href="#contact" className="hover:text-gray-900">Contact</a>
        </nav>

        <div className="hidden md:flex gap-3">
          <a href="#contact" className="px-4 py-2 bg-indigo-600 text-white rounded-lg shadow">Contact</a>
          <button className="px-4 py-2 border rounded-lg text-sm">Sign in</button>
        </div>

        <div className="md:hidden">
          <button className="p-2 rounded-lg border">Menu</button>
        </div>
      </div>
    </header>
  )
}
