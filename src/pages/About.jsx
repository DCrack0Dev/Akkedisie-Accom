import React from 'react'
import { Smile, Calendar, Star, Navigation } from 'lucide-react'

const About = () => {
  return (
    <div className="pt-32 bg-road-black min-h-screen text-white overflow-hidden relative">
      <div className="absolute top-0 left-0 w-full h-1 bg-road-yellow"></div>
      
      <section className="py-24 relative z-10">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <div className="grid lg:grid-cols-2 gap-20 items-center mb-32">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="h-[3px] w-12 bg-road-yellow"></div>
                <span className="text-road-yellow text-sm font-black uppercase tracking-[0.3em]">Our Reputation</span>
              </div>
              <h1 className="text-5xl lg:text-7xl font-black mb-12 leading-tight tracking-tight uppercase italic">Built on <br /><span className="text-road-yellow text-6xl md:text-8xl">Results.</span></h1>
              <p className="text-lg md:text-xl text-white/50 mb-12 font-bold uppercase tracking-widest italic">
                Akkedissie Driving School has been the leading choice for student drivers in Strand for over a decade.
              </p>
              <div className="space-y-12">
                {[
                  { icon: Smile, title: 'Expert Instruction', desc: 'Our certified instructors bring over 10 years of professional teaching experience, ensuring you learn from the best in the industry.' },
                  { icon: Calendar, title: 'Structured Learning', desc: 'We follow a proven curriculum that builds your skills logically, from basic car control to advanced defensive driving.' },
                  { icon: Star, title: 'Proven Pass Rate', desc: 'With a 98% first-time pass rate, our methods are specifically designed to meet and exceed official test requirements.' },
                ].map((item, i) => (
                  <div key={i} className="flex gap-8 group">
                    <div className="flex-shrink-0 w-16 h-16 bg-asphalt text-road-yellow rounded-lg flex items-center justify-center group-hover:bg-road-yellow group-hover:text-asphalt transition-all duration-300 transform group-hover:-translate-y-1">
                      <item.icon className="w-8 h-8" />
                    </div>
                    <div>
                      <h4 className="text-2xl font-black mb-3 tracking-tight uppercase italic">{item.title}</h4>
                      <p className="text-white/40 text-base md:text-lg leading-relaxed font-bold tracking-tight">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="relative">
              <div className="absolute inset-0 bg-road-yellow/10 rounded-full blur-[120px]"></div>
              <div className="grid grid-cols-2 gap-6 md:gap-8 relative">
                <div className="bg-asphalt p-8 md:p-12 rounded-xl border border-white/5 shadow-road">
                  <p className="text-4xl md:text-6xl font-black text-road-yellow mb-4 tracking-tight italic">1000+</p>
                  <p className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40">Successful Drivers</p>
                </div>
                <div className="bg-asphalt p-8 md:p-12 rounded-xl border border-white/5 shadow-road mt-12 md:mt-16">
                  <p className="text-4xl md:text-6xl font-black text-road-yellow mb-4 tracking-tight italic">10yr+</p>
                  <p className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40">Excellence</p>
                </div>
              </div>
              <div className="absolute -bottom-20 -right-20 opacity-5">
                <Navigation size={400} />
              </div>
            </div>
          </div>

          {/* Vision Section */}
          <div className="bg-white rounded-3xl p-10 md:p-24 text-asphalt shadow-road relative overflow-hidden">
            <div className="max-w-3xl">
              <h3 className="text-3xl md:text-4xl font-black mb-6 md:mb-8 tracking-tight uppercase italic">Our Vision for <span className="text-road-yellow">Safe Roads.</span></h3>
              <p className="text-lg md:text-xl text-asphalt/60 leading-relaxed font-bold uppercase tracking-widest mb-8 md:mb-10">
                We believe that good driving is more than just passing a test—it's about developing a lifetime of safe habits and responsible road behavior.
              </p>
              <div className="h-1 w-24 bg-asphalt"></div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default About
