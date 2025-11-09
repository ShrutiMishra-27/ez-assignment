import React from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Services from './components/Services'
import WhyChoose from './components/WhyChoose'
import Partners from './components/Partners'
import Testimonials from './components/Testimonials'
import ContactForm from './components/ContactForm'
import Footer from './components/Footer'

export default function App(){
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <section className="max-w-6xl mx-auto px-6 py-12">
          <Services />
        </section>
        <section className="bg-gray-50 py-12">
          <div className="max-w-6xl mx-auto px-6">
            <WhyChoose />
          </div>
        </section>
        <section className="max-w-6xl mx-auto px-6 py-12">
          <Partners />
        </section>
        <section className="bg-white py-12">
          <div className="max-w-6xl mx-auto px-6">
            <Testimonials />
          </div>
        </section>
        <section id="contact" className="max-w-6xl mx-auto px-6 py-12">
          <div className="bg-white rounded-2xl shadow-lg p-6 md:p-10">
            <h2 className="text-2xl md:text-3xl font-bold mb-2">Get in touch</h2>
            <p className="text-gray-500 mb-6">Have a question or want to work together? Fill the form and we'll reach out.</p>
            <ContactForm />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
