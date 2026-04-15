import React from 'react'
import { ShieldCheck } from 'lucide-react'
import { Link } from 'react-router-dom'

const Packages = () => {
  return (
    <div className="pt-32 bg-road-grey min-h-screen">
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 mb-24">
          <div className="flex items-center gap-3 mb-6">
            <div className="h-[3px] w-12 bg-road-yellow"></div>
            <span className="text-road-yellow text-sm font-black uppercase tracking-[0.3em]">Lesson Packages</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-road-black tracking-tight uppercase italic mb-8">Invest in <br /><span className="text-asphalt/40">Your Freedom.</span></h1>
          <p className="text-lg md:text-xl text-asphalt/60 leading-relaxed max-w-2xl font-bold uppercase tracking-normal italic">
            High-quality driving instruction at competitive rates. Choose the package that fits your goals.
          </p>
        </div>

        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <div className="grid md:grid-cols-3 gap-8 mb-32">
            {[
              { 
                title: 'Single Lesson', 
                price: 'R250', 
                features: ['1 Hour Intensive Session', 'Pick up & Drop off included', 'Personalized instructor feedback', 'Flexible scheduling'] 
              },
              { 
                title: 'Starter Pack', 
                price: 'R1150', 
                features: ['5 Dedicated Lessons', 'Full test route preparation', 'K53 technique focus', 'Confidence building exercises'], 
                popular: true 
              },
              { 
                title: 'Pro Pack', 
                price: 'R2200', 
                features: ['10 Full Lessons', 'Mock Practical Test', 'Priority scheduling', 'Test day vehicle rental support'] 
              },
            ].map((pkg, i) => (
              <div key={i} className={`bg-road-black rounded-2xl overflow-hidden border-2 flex flex-col transition-all duration-500 ${
                pkg.popular ? 'border-road-yellow shadow-2xl scale-105 relative z-10' : 'border-white/5 shadow-road hover:-translate-y-2'
              }`}>
                {pkg.popular && (
                  <div className="bg-road-yellow text-road-black py-4 text-center font-black uppercase tracking-[0.3em] text-xs italic">
                    Strand's Best Value
                  </div>
                )}
                <div className={`p-8 md:p-12 flex flex-col flex-grow`}>
                  <h3 className="text-2xl md:text-3xl font-black mb-4 text-white tracking-tight uppercase italic">{pkg.title}</h3>
                  <div className="flex items-baseline gap-2 mb-8 md:mb-10">
                    <span className="text-5xl md:text-6xl font-black text-road-yellow tracking-tight italic">{pkg.price}</span>
                    <span className="text-white/30 font-black uppercase tracking-widest text-xs">/ total</span>
                  </div>
                  <ul className="space-y-6 mb-12 flex-grow">
                    {pkg.features.map((f, j) => (
                      <li key={j} className="flex items-start gap-4">
                        <ShieldCheck size={20} className="text-road-yellow shrink-0" />
                        <span className="text-sm font-bold uppercase tracking-widest text-white/60 leading-tight">{f}</span>
                      </li>
                    ))}
                  </ul>
                  <Link 
                    to="/contact" 
                    className={`w-full py-6 rounded font-black uppercase tracking-[0.3em] text-center transition-all ${
                      pkg.popular 
                        ? 'bg-road-yellow text-road-black hover:bg-white hover:shadow-xl shadow-lg' 
                        : 'bg-white/10 text-white hover:bg-road-yellow hover:text-road-black'
                    }`}
                  >
                    Get Started
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Value Section */}
          <div className="bg-road-black rounded-3xl p-16 md:p-24 text-white text-center relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-road-yellow"></div>
            <h3 className="text-4xl font-black tracking-tighter uppercase italic mb-8 relative z-10">Our Guarantee <span className="text-road-yellow">To You.</span></h3>
            <p className="text-xl text-white/50 max-w-2xl mx-auto font-bold uppercase tracking-widest mb-12 relative z-10 leading-relaxed">
              We are committed to providing professional, patient, and reliable training that builds safe and confident drivers for life.
            </p>
            <div className="grid sm:grid-cols-3 gap-12 relative z-10">
              {[
                { label: 'Licensed Instructors', icon: '01' },
                { label: 'Dual-Control Cars', icon: '02' },
                { label: 'High Pass Rate', icon: '03' },
              ].map((item, i) => (
                <div key={i} className="flex flex-col items-center">
                  <span className="text-6xl font-black text-white/5 mb-4 block">{item.icon}</span>
                  <span className="text-xs font-black uppercase tracking-[0.3em] text-road-yellow">{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Packages
