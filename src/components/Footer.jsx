import React from 'react'

export default function Footer(){
  return (
    <footer className="bg-gray-900 text-gray-200">
      <div className="max-w-6xl mx-auto px-6 py-12 grid md:grid-cols-3 gap-6">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-gradient-to-r from-indigo-500 to-pink-500 rounded-full flex items-center justify-center text-white font-bold">EZ</div>
            <div>
              <h4 className="font-bold">EZ Labs</h4>
              <div className="text-sm text-gray-400">Design-forward front-end</div>
            </div>
          </div>
          <p className="text-gray-400 text-sm">Building accessible and performant web experiences.</p>
        </div>

        <div className="text-sm text-gray-400">
          <h5 className="font-semibold text-gray-200 mb-2">Product</h5>
          <ul className="space-y-2">
            <li>Features</li>
            <li>Pricing</li>
            <li>Integrations</li>
          </ul>
        </div>

        <div>
          <h5 className="font-semibold text-gray-200 mb-2">Contact</h5>
          <div className="text-sm text-gray-400">hello@ezlabs.example</div>
          <div className="text-sm text-gray-400 mt-2">&copy; {new Date().getFullYear()} EZ Labs</div>
        </div>
      </div>
    </footer>
  )
}
