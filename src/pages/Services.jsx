import React from 'react'
import { GraduationCap, ShieldCheck, Clock, Navigation } from 'lucide-react'

const Services = () => {
  return (
    <div className="pt-32 bg-road-grey min-h-screen">
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 mb-24">
          <div className="flex items-center gap-3 mb-6">
            <div className="h-[3px] w-12 bg-road-yellow"></div>
            <span className="text-road-yellow text-sm font-black uppercase tracking-[0.3em]">Our Services</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-road-black tracking-tight uppercase italic mb-8">Professional <br /><span className="text-asphalt/40">Driver Training.</span></h1>
          <p className="text-lg md:text-xl text-asphalt/60 leading-relaxed max-w-2xl font-bold uppercase tracking-normal">
            Comprehensive instruction tailored to your specific needs and goals, ensuring you pass with confidence.
          </p>
        </div>

        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <div className="grid md:grid-cols-3 gap-12 mb-32">
            {[
              { 
                icon: GraduationCap, 
                title: 'Beginner Lessons', 
                desc: 'Master car control from day one with patient, professional guidance.' 
              },
              { 
                icon: ShieldCheck, 
                title: 'Test Preparation', 
                desc: 'Mock exams and route familiarization to ensure a first-time pass.' 
              },
              { 
                icon: Clock, 
                title: 'Refresher Lessons', 
                desc: 'Regain your edge and confidence with customized refresher sessions.' 
              },
            ].map((service, i) => (
              <div key={i} className="bg-road-black p-8 md:p-12 rounded-2xl shadow-2xl group relative overflow-hidden transform hover:-translate-y-2 transition-all duration-500">
                <div className="absolute top-0 left-0 w-full h-2 bg-road-yellow"></div>
                <div className="inline-flex items-center justify-center w-20 h-20 md:w-24 md:h-24 bg-asphalt text-road-yellow rounded-xl mb-8 md:mb-10 group-hover:bg-road-yellow group-hover:text-road-black transition-colors shadow-lg">
                  <service.icon className="w-10 h-10 md:w-12 md:h-12" />
                </div>
                <h3 className="text-2xl md:text-3xl font-black mb-4 md:mb-6 text-white uppercase tracking-tight italic">{service.title}</h3>
                <p className="text-white/60 leading-relaxed text-base md:text-lg font-bold tracking-tight">{service.desc}</p>
                <div className="absolute -bottom-10 -right-10 opacity-5 group-hover:opacity-10 transition-opacity">
                  <Navigation className="w-40 h-40 text-white" />
                </div>
              </div>
            ))}
          </div>

          {/* Secondary Services */}
          <div className="bg-white rounded-3xl p-16 md:p-24 shadow-road border border-road-black/5 relative overflow-hidden">
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <div>
                <h3 className="text-4xl font-black text-road-black mb-8 tracking-tighter uppercase italic">Extra Support <br /><span className="text-road-yellow">For Your Success.</span></h3>
                <div className="space-y-6">
                  {[
                    'Pick-up and Drop-off service',
                    'Dual-control training vehicles',
                    'K53 Theory guidance',
                    'Weekend lesson availability',
                    'Post-license highway training'
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-4">
                      <div className="w-2 h-2 bg-road-yellow rotate-45"></div>
                      <span className="text-sm font-black uppercase tracking-widest text-asphalt/70">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="relative">
                <img src="https://images.unsplash.com/photo-1591115765373-520b7a2d7a59?auto=format&fit=crop&q=80&w=800" alt="Training" className="rounded-2xl shadow-road" />
                <div className="absolute inset-0 bg-road-yellow/10 rounded-2xl"></div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Services
