import React from 'react'
import { Link } from 'react-router-dom'
import { Navigation, MapPin, Phone, MessageCircle } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="py-24 bg-road-black text-white border-t border-white/5 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 relative z-10">
        <div className="grid md:grid-cols-4 gap-16 mb-20">
          <div className="col-span-2">
            <Link to="/" className="flex items-center gap-3 mb-8 group">
              <div className="bg-road-yellow p-2 rounded-lg transition-transform group-hover:rotate-12">
                <Navigation className="w-6 h-6 text-road-black fill-road-black" />
              </div>
              <span className="text-2xl font-black text-white tracking-tighter uppercase italic">
                AKKEDISSIE<span className="text-road-yellow"> DRIVING</span>
              </span>
            </Link>
            <p className="text-white/40 text-sm font-bold uppercase tracking-widest leading-relaxed max-w-sm italic">
              Strand's premier driving school. Building confident, skilled, and safe drivers for over 10 years.
            </p>
          </div>
          
          <div>
            <h4 className="text-xs font-black uppercase tracking-[0.4em] text-road-yellow mb-8 italic">Quick Links</h4>
            <div className="flex flex-col space-y-4 text-xs font-bold uppercase tracking-widest text-white/60">
              <Link to="/services" className="hover:text-white transition">Our Services</Link>
              <Link to="/packages" className="hover:text-white transition">Lesson Pricing</Link>
              <Link to="/about" className="hover:text-white transition">Why Choose Us</Link>
              <Link to="/contact" className="hover:text-white transition">Book a Lesson</Link>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-black uppercase tracking-[0.4em] text-road-yellow mb-8 italic">Connect</h4>
            <div className="flex flex-col space-y-4 text-xs font-bold uppercase tracking-widest text-white/60">
              <div className="flex items-center gap-3 italic">
                <Phone size={14} className="text-road-yellow" /> +27 82 123 4567
              </div>
              <div className="flex items-center gap-3 italic">
                <MapPin size={14} className="text-road-yellow" /> Strand, South Africa
              </div>
            </div>
          </div>
        </div>
        
        <div className="pt-12 border-t border-white/5 text-center">
          <p className="text-[10px] font-black uppercase tracking-[0.5em] text-white/20">
            &copy; {new Date().getFullYear()} Akkedissie Driving School. Professional Excellence on the Road.
          </p>
        </div>
      </div>
      <div className="absolute -bottom-20 -left-20 opacity-5">
        <Navigation size={400} />
      </div>
    </footer>
  )
}

export default Footer
