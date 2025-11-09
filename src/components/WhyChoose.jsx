import React from 'react'

const items = [
  {title:'Design-led approach', desc:'We prioritize clarity, hierarchy, and intent in every screen.'},
  {title:'Fast delivery', desc:'Optimized workflows to ship features quickly.'},
  {title:'Collaborative process', desc:'Design reviews and iteration loops with stakeholders.'},
]

export default function WhyChoose(){
  return (
    <section id="why">
      <div className="grid md:grid-cols-2 gap-8 items-center">
        <div>
          <h3 className="text-3xl font-bold mb-4">Why choose EZ Labs?</h3>
          <p className="text-gray-600 mb-6">We craft interfaces that are performant, accessible, and delightful to use — with attention to detail and strong engineering discipline.</p>

          <ul className="space-y-4">
            {items.map((it, i)=>(
              <li key={i} className="flex gap-4 items-start">
                <div className="min-w-[44px] h-11 rounded-lg bg-indigo-50 flex items-center justify-center font-bold text-indigo-600">{i+1}</div>
                <div>
                  <h4 className="font-semibold">{it.title}</h4>
                  <p className="text-gray-500 text-sm">{it.desc}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl bg-gradient-to-br from-indigo-600 to-pink-500 text-white p-8 shadow-lg">
          <h4 className="text-xl font-bold mb-2">Design + Dev</h4>
          <p className="text-indigo-100 mb-4">We bridge design and engineering to deliver products that scale beautifully.</p>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white/10 p-4 rounded-lg">Fast Iterations</div>
            <div className="bg-white/10 p-4 rounded-lg">Reusable Components</div>
            <div className="bg-white/10 p-4 rounded-lg">Testing & QA</div>
            <div className="bg-white/10 p-4 rounded-lg">Performance</div>
          </div>
        </div>
      </div>
    </section>
  )
}
