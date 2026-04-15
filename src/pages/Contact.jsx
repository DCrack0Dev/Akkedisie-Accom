import React from 'react'
import { Phone, MessageCircle, Send, Navigation, MapPin } from 'lucide-react'

const Contact = () => {
  return (
    <div className="pt-32 bg-road-grey min-h-screen">
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 mb-20">
          <div className="flex items-center gap-3 mb-6">
            <div className="h-[3px] w-12 bg-road-yellow"></div>
            <span className="text-road-yellow text-sm font-black uppercase tracking-[0.3em]">Contact Us</span>
          </div>
          <h1 className="text-5xl lg:text-7xl font-black text-road-black tracking-tight uppercase italic mb-8">Start Your <br /><span className="text-asphalt/40 text-6xl md:text-8xl">Journey Today.</span></h1>
          <p className="text-lg md:text-xl text-asphalt/60 max-w-2xl font-bold uppercase tracking-normal italic">
            Ready to get your license? Fill out the form below or reach out directly to secure your first lesson.
          </p>
        </div>

        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <div className="grid lg:grid-cols-2 gap-20 items-start mb-32">
            <div className="space-y-6 md:space-y-8">
              <div className="bg-white p-8 md:p-10 rounded-xl border border-asphalt/10 shadow-road flex items-center gap-6 md:gap-8 group hover:border-road-yellow transition-all duration-300">
                <div className="w-16 h-16 md:w-20 md:h-20 bg-road-black text-road-yellow rounded-lg flex items-center justify-center shrink-0 group-hover:bg-road-yellow group-hover:text-road-black transition-all">
                  <Phone size={28} className="md:w-8 md:h-8" />
                </div>
                <div>
                  <p className="text-[10px] font-black text-asphalt/40 uppercase tracking-widest mb-2">Call Direct</p>
                  <p className="text-xl md:text-2xl font-black text-road-black tracking-tight uppercase italic">+27 82 123 4567</p>
                </div>
              </div>
              
              <div className="bg-white p-8 md:p-10 rounded-xl border border-asphalt/10 shadow-road flex items-center gap-6 md:gap-8 group hover:border-road-yellow transition-all duration-300">
                <div className="w-16 h-16 md:w-20 md:h-20 bg-road-black text-road-yellow rounded-lg flex items-center justify-center shrink-0 group-hover:bg-road-yellow group-hover:text-road-black transition-all">
                  <MessageCircle size={28} className="md:w-8 md:h-8" />
                </div>
                <div>
                  <p className="text-[10px] font-black text-asphalt/40 uppercase tracking-widest mb-2">WhatsApp Us</p>
                  <p className="text-xl md:text-2xl font-black text-road-black tracking-tight uppercase italic">Send Message</p>
                </div>
              </div>

              <div className="bg-road-black p-10 md:p-12 rounded-3xl text-white relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-64 h-64 bg-road-yellow/10 rounded-full blur-[80px] -mr-32 -mt-32"></div>
                <div className="flex items-center gap-3 mb-6 md:mb-8 relative z-10">
                  <Navigation className="w-6 h-6 text-road-yellow" />
                  <span className="text-lg md:text-xl font-black uppercase italic tracking-tight">AKKEDISSIE<span className="text-road-yellow"> DRIVING</span></span>
                </div>
                <p className="text-white/50 leading-relaxed font-bold uppercase tracking-widest mb-6 md:mb-8 relative z-10 italic text-sm md:text-base">
                  Join our community of over 1000+ successful drivers in Strand. Professional training for a lifetime of safe driving.
                </p>
                <div className="flex items-center gap-4 text-[10px] md:text-xs font-black uppercase tracking-[0.3em] text-road-yellow relative z-10">
                  <MapPin size={16} /> Strand, South Africa
                </div>
              </div>
            </div>

            <div className="bg-white p-8 md:p-12 rounded-3xl shadow-road border border-asphalt/5">
              <h3 className="text-2xl md:text-3xl font-black mb-8 md:mb-10 uppercase tracking-tight text-asphalt italic">Quick Inquiry</h3>
              <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-[0.3em] text-asphalt/40 mb-3">Full Name</label>
                  <input type="text" className="w-full px-8 py-5 bg-road-grey border border-asphalt/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-road-yellow focus:bg-white transition-all text-lg font-bold" placeholder="e.g. JOHN DOE" />
                </div>
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-[0.3em] text-asphalt/40 mb-3">Phone Number</label>
                  <input type="tel" className="w-full px-8 py-5 bg-road-grey border border-asphalt/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-road-yellow focus:bg-white transition-all text-lg font-bold" placeholder="+27 82 123 4567" />
                </div>
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-[0.3em] text-asphalt/40 mb-3">Service Required</label>
                  <select className="w-full px-8 py-5 bg-road-grey border border-asphalt/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-road-yellow focus:bg-white transition-all text-lg font-bold appearance-none cursor-pointer">
                    <option>BEGINNER LESSONS</option>
                    <option>TEST PREPARATION</option>
                    <option>REFRESHER LESSONS</option>
                  </select>
                </div>
                <button className="w-full py-6 bg-road-black text-white rounded font-black uppercase tracking-[0.4em] hover:bg-road-yellow hover:text-road-black transition-all flex items-center justify-center gap-4 shadow-xl group">
                  Send Message <Send className="w-6 h-6 group-hover:translate-x-2 group-hover:-translate-y-1 transition-transform" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Contact
