import React from 'react'

const logos = new Array(6).fill(0).map((_,i)=>({id:i+1}))
export default function Partners(){
  return (
    <section>
      <div className="text-center mb-8">
        <h3 className="text-xl font-semibold">Trusted by</h3>
        <p className="text-gray-500 mt-2">Companies we've partnered with</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4 items-center">
        {logos.map(l=>(
          <div key={l.id} className="p-4 bg-white rounded-lg shadow-sm flex items-center justify-center">
            <div className="text-gray-400 text-sm">Logo {l.id}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
