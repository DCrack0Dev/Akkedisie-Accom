import React from 'react'
import { Link } from 'react-router-dom'
import { Star, MessageCircle, Award, ShieldCheck, Clock, Navigation } from 'lucide-react'

const Home = () => {
  return (
    <div className="animate-fadeIn bg-road-grey">
      {/* Hero Section */}
      <section className="relative min-h-screen flex flex-col bg-road-black">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&q=80&w=2000" 
            alt="Professional Driving" 
            className="w-full h-full object-cover opacity-50 grayscale hover:grayscale-0 transition-all duration-1000"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-road-black via-road-black/80 to-transparent"></div>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-road-yellow/10 via-transparent to-transparent opacity-50"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 w-full flex-grow flex flex-col justify-center pt-32 pb-20">
          <div className="max-w-3xl">
            <div className="flex items-center gap-4 mb-6 md:mb-8">
              <div className="h-[3px] w-12 bg-road-yellow shadow-[0_0_15px_rgba(255,195,0,0.5)]"></div>
              <span className="text-road-yellow text-[10px] md:text-xs font-black uppercase tracking-[0.4em] drop-shadow-sm">Strand's Premier Choice</span>
            </div>
            <h1 className="text-4xl sm:text-6xl md:text-8xl font-black text-white leading-[1.1] mb-6 md:mb-10 tracking-tight uppercase italic">
              Learn to <br />
              <span className="text-road-yellow drop-shadow-[0_5px_15px_rgba(255,195,0,0.3)]">Master</span> <br />
              The Road.
            </h1>
            <p className="text-base md:text-lg text-white/70 mb-8 md:mb-12 max-w-xl leading-relaxed font-bold uppercase tracking-normal border-l-4 border-road-yellow pl-6">
              Professional, high-intensity driving instruction for the next generation of safe drivers.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 md:gap-6">
              <Link to="/contact" className="inline-flex justify-center items-center px-8 md:px-10 py-4 md:py-5 bg-road-yellow text-road-black text-xs md:text-sm font-black uppercase tracking-widest rounded shadow-road hover:bg-white transition-all transform hover:scale-105 active:scale-95">
                Book First Lesson
              </Link>
              <Link to="/packages" className="inline-flex justify-center items-center px-8 md:px-10 py-4 md:py-5 bg-transparent border-2 border-white text-white text-xs md:text-sm font-black uppercase tracking-widest rounded hover:bg-white hover:text-road-black transition-all">
                View All Packages
              </Link>
            </div>
          </div>
        </div>

        {/* Stats Bar */}
        <div className="relative z-10 w-full bg-asphalt/95 backdrop-blur-sm border-t border-white/5 py-4 md:py-6">
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
            {[
              { label: 'Pass Rate', value: '98%' },
              { label: 'Students', value: '1000+' },
              { label: 'Experience', value: '10 Yrs' },
              { label: 'Satisfaction', value: '100%' },
            ].map((stat, i) => (
              <div key={i} className="text-center border-white/5 border-r last:border-0 lg:odd:border-r lg:even:border-r lg:last:border-0">
                <p className="text-xl md:text-2xl font-black text-road-yellow mb-0.5 tracking-tight italic uppercase">{stat.value}</p>
                <p className="text-[9px] md:text-[10px] font-bold text-white/40 uppercase tracking-[0.15em]">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Structured Benefits - High Impact */}
      <section className="py-20 md:py-32 bg-road-yellow relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_left,_var(--tw-gradient-stops))] from-white via-transparent to-transparent"></div>
        </div>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-12 md:mb-20">
            <h2 className="text-[10px] md:text-xs font-black text-road-black uppercase tracking-[0.5em] mb-3 md:mb-4">Elite Training</h2>
            <h3 className="text-4xl md:text-6xl font-black text-road-black tracking-tight uppercase italic">Why We Are Different.</h3>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {[
              { 
                icon: ShieldCheck, 
                title: 'Safe Control', 
                desc: 'Modern dual-control vehicles and safety-first teaching methods for total peace of mind.' 
              },
              { 
                icon: Clock, 
                title: 'Fast Track', 
                desc: 'Structured lessons designed to get you test-ready faster than any other school in Strand.' 
              },
              { 
                icon: Award, 
                title: 'Certified Pro', 
                desc: 'Highly experienced, fully licensed instructors with a track record of 1000+ passes.' 
              },
            ].map((benefit, i) => (
              <div key={i} className="bg-road-black p-6 md:p-10 rounded-2xl shadow-2xl group hover:bg-asphalt transition-all duration-500">
                <div className="w-14 h-14 md:w-20 md:h-20 bg-road-yellow text-road-black rounded-xl flex items-center justify-center mb-6 md:mb-10 group-hover:scale-110 transition-transform shadow-lg">
                  <benefit.icon size={28} className="md:w-9 md:h-9" />
                </div>
                <h3 className="text-2xl md:text-3xl font-black text-white mb-3 md:mb-6 uppercase tracking-tight italic">{benefit.title}</h3>
                <p className="text-white/50 leading-relaxed font-bold tracking-tight text-sm md:text-base">{benefit.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dark Call to Action */}
      <section className="py-24 md:py-40 bg-road-black text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-road-yellow"></div>
        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <h2 className="text-3xl md:text-6xl font-black text-white mb-8 md:mb-12 tracking-tight uppercase italic leading-tight">
            Pass Your Test with <br />
            <span className="text-road-yellow underline decoration-road-yellow underline-offset-8">Confidence.</span>
          </h2>
          <p className="text-base md:text-lg text-white/50 mb-10 md:mb-14 font-bold uppercase tracking-widest leading-relaxed">
            Don't just learn to drive. <br className="md:hidden" /> Learn to master the road.
          </p>
          <div className="flex justify-center">
            <Link to="/contact" className="px-10 md:px-14 py-4 md:py-5 bg-road-yellow text-road-black text-sm md:text-base font-black uppercase tracking-[0.2em] rounded shadow-road hover:bg-white transition-all transform hover:scale-105">
              Start Today
            </Link>
          </div>
        </div>
        <div className="absolute inset-0 opacity-5">
          <Navigation className="w-[800px] h-[800px] absolute -top-40 -right-40 text-white" />
        </div>
      </section>
    </div>
  )
}

export default Home
