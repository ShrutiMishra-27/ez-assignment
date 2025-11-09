import React, { useState } from 'react'

const data = [
  {name:'Aisha K', role:'Product Manager', quote:'EZ Labs delivered a high quality frontend. Fast and communicative.'},
  {name:'Rahul S', role:'CTO', quote:'Great engineer — the UI felt polished and accessible.'},
  {name:'Priya M', role:'Designer', quote:'Loved the attention to spacing and typography.'},
]

export default function Testimonials(){
  const [i, setI] = useState(0)
  function next(){ setI((i+1)%data.length) }
  function prev(){ setI((i-1+data.length)%data.length) }

  return (
    <section>
      <div className="text-center mb-8">
        <h3 className="text-xl font-semibold">What people say</h3>
        <p className="text-gray-500 mt-2">Client feedback and testimonials</p>
      </div>

      <div className="relative">
        <div className="bg-white rounded-2xl p-8 shadow-md">
          <p className="text-gray-700 mb-4">"{data[i].quote}"</p>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-indigo-100 flex items-center justify-center font-semibold text-indigo-700">{data[i].name.split(' ')[0][0]}</div>
            <div>
              <div className="font-semibold">{data[i].name}</div>
              <div className="text-sm text-gray-500">{data[i].role}</div>
            </div>
          </div>
        </div>

        <div className="absolute -top-4 right-0 flex gap-2">
          <button onClick={prev} className="p-2 bg-white rounded-full shadow">‹</button>
          <button onClick={next} className="p-2 bg-white rounded-full shadow">›</button>
        </div>
      </div>
    </section>
  )
}
