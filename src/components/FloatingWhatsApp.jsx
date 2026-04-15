import React from 'react'
import { MessageCircle, Phone } from 'lucide-react'

const FloatingWhatsApp = () => {
  return (
    <>
      {/* Sticky CTAs */}
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 w-[90%] max-w-md z-50 flex gap-4 md:hidden">
        <a href="tel:+27821234567" className="flex-1 bg-road-black text-white py-5 rounded shadow-2xl flex items-center justify-center font-black uppercase tracking-widest text-xs italic">
          <Phone className="w-4 h-4 mr-2" /> Call
        </a>
        <a href="https://wa.me/27821234567" className="flex-1 bg-asphalt text-white py-5 rounded shadow-2xl flex items-center justify-center font-black uppercase tracking-widest text-xs italic">
          <MessageCircle className="w-4 h-4 mr-2 text-road-yellow" /> WhatsApp
        </a>
      </div>

      {/* Desktop Floating WhatsApp */}
      <a 
        href="https://wa.me/27821234567" 
        className="fixed bottom-10 right-10 bg-asphalt/80 backdrop-blur-md text-white p-5 rounded-full shadow-road hover:scale-110 hover:bg-asphalt transition hidden md:flex z-50 group border border-white/5"
      >
        <div className="absolute inset-0 rounded-full bg-asphalt animate-ping opacity-20"></div>
        <MessageCircle size={32} className="relative z-10 text-road-yellow" />
        <span className="absolute right-full mr-6 bg-road-black text-white px-6 py-3 rounded text-[10px] font-black uppercase tracking-[0.2em] shadow-2xl opacity-0 group-hover:opacity-100 transition-all whitespace-nowrap border border-white/10">
          Book via WhatsApp
        </span>
      </a>
    </>
  )
}

export default FloatingWhatsApp
