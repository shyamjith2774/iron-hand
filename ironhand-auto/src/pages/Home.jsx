import { Link } from 'react-router-dom'
import { ArrowRight, Shield, Clock, Star, CheckCircle, Wrench, Zap, Droplets, Settings, Wind, Circle } from 'lucide-react'
import SectionTag from '../components/SectionTag'
import useScrollReveal from '../components/useScrollReveal'

/* ─── Data ─── */
const tickerItems = ['Engine Repair', 'Oil Change', 'Brake Service', 'Tyre Replacement', 'Full Diagnostics', 'Transmission', 'AC Service', 'Wheel Alignment']

const services = [
  { icon: <Zap size={28} />, title: 'Engine Diagnostics', desc: 'State-of-the-art OBD-II scanning and manual inspection before we turn a single wrench.' },
  { icon: <Circle size={28} />, title: 'Brake & Suspension', desc: 'Full brake pad, rotor, caliper, and shock absorber service that keeps you safe on every road.' },
  { icon: <Droplets size={28} />, title: 'Oil & Fluid Service', desc: 'Oil changes, coolant flushes, transmission fluid top-ups — maintenance that extends engine life.' },
  { icon: <Settings size={28} />, title: 'Transmission Repair', desc: 'Manual and automatic gearbox rebuilds, clutch replacement, performed by certified specialists.' },
  { icon: <Wind size={28} />, title: 'AC & Electrical', desc: 'Air conditioning re-gas, compressor repair, and full electrical fault-finding diagnostics.' },
  { icon: <Wrench size={28} />, title: 'Wheel Alignment', desc: 'Precision 4-wheel laser alignment to reduce tyre wear and improve handling.' },
]

const testimonials = [
  { name: 'James Holloway', role: 'BMW 3 Series Owner', avatar: 'https://randomuser.me/api/portraits/men/32.jpg', text: 'Brought my car in with an oil leak nobody else could trace. IronHand found it in an hour and had it fixed by afternoon. Honest guys, fair prices.' },
  { name: 'Sarah Mensah', role: 'Ford Focus Owner', avatar: 'https://randomuser.me/api/portraits/women/44.jpg', text: 'These guys saved me hundreds compared to the dealership quote. Same quality work, proper explanation of what was wrong. Won\'t go anywhere else now.' },
  { name: 'David Okafor', role: 'Toyota Camry Owner', avatar: 'https://randomuser.me/api/portraits/men/67.jpg', text: 'My transmission was slipping and I was dreading the bill. They diagnosed it fast, gave me a written quote, and stuck to it. Car drives perfectly now.' },
]

const whyUs = [
  { icon: <CheckCircle size={18} className="text-red" />, title: 'Transparent Pricing', desc: 'Detailed written quote before any work begins. No hidden charges, ever.' },
  { icon: <Shield size={18} className="text-red" />, title: 'ASE Certified Technicians', desc: 'Every mechanic on our team is certified and undergoes ongoing training.' },
  { icon: <Clock size={18} className="text-red" />, title: 'Fast Turnaround', desc: 'Most standard services completed same day. We respect your time.' },
  { icon: <Star size={18} className="text-red" />, title: '12-Month Guarantee', desc: 'All parts and labour covered for a full year — zero questions asked.' },
]

/* ─── Sub-components ─── */
function RevealDiv({ children, className = '', delay = 0 }) {
  const { ref, visible } = useScrollReveal()
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  )
}

/* ─── Page ─── */
export default function Home() {
  return (
    <>
      {/* ── HERO ── */}
      <section className="relative min-h-screen grid grid-cols-1 lg:grid-cols-2 overflow-hidden">
        {/* Left */}
        <div className="flex flex-col justify-center px-6 sm:px-12 lg:px-20 pt-32 pb-16 relative z-10">
          <div className="flex items-center gap-3 mb-6">
            <span className="w-8 h-0.5 bg-red" />
            <span className="font-condensed font-bold text-xs tracking-[0.35em] uppercase text-red">Certified Auto Technician</span>
          </div>

          <h1 className="font-display text-[clamp(4rem,9vw,8.5rem)] leading-[0.9] tracking-wide mb-7">
            WE FIX<br />
            <span className="text-red">WHAT</span><br />
            <span className="text-stroke">OTHERS</span><br />
            CAN'T.
          </h1>

          <p className="text-silver font-light text-base sm:text-lg leading-relaxed max-w-md mb-10">
            Precision diagnostics, honest pricing, and expert repairs that get you back on the road — fast. Serving the community since 2008 with over 5,000 vehicles serviced.
          </p>

          <div className="flex flex-wrap gap-4 mb-14">
            <Link to="/contact" className="bg-red hover:bg-red-dark transition-all duration-200 text-white font-condensed font-bold text-sm tracking-[0.2em] uppercase px-8 py-4 rounded-sm flex items-center gap-2 group">
              Book a Service
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link to="/services" className="border border-white/25 hover:border-white transition-all duration-200 text-white font-condensed font-bold text-sm tracking-[0.2em] uppercase px-8 py-4 rounded-sm">
              Our Services
            </Link>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap gap-8 pt-8 border-t border-white/[0.08]">
            {[['18+', 'Years Experience'], ['5K+', 'Cars Repaired'], ['4.9★', 'Customer Rating']].map(([num, label]) => (
              <div key={label}>
                <span className="font-display text-4xl sm:text-5xl text-yellow block leading-none">{num}</span>
                <span className="font-condensed text-xs tracking-[0.12em] uppercase text-silver mt-1 block">{label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right image */}
        <div className="hidden lg:block relative overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=1000&auto=format&fit=crop&q=80"
            alt="Mechanic working"
            className="w-full h-full object-cover animate-slowzoom"
          />
          {/* Gradient overlays */}
          <div className="absolute inset-0 bg-gradient-to-r from-dark via-dark/20 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-dark via-transparent to-transparent" />
          {/* ASE Badge */}
          <div className="absolute bottom-10 right-10 w-24 h-24 rounded-full bg-red flex flex-col items-center justify-center text-center animate-rotatebadge">
            <span className="font-display text-2xl leading-none">ASE</span>
            <span className="text-[9px] tracking-wider uppercase text-white/80">Certified</span>
          </div>
        </div>

        {/* Grid lines bg */}
        <div className="absolute inset-0 grid-line-bg opacity-100 pointer-events-none" />
      </section>

      {/* ── TICKER ── */}
      <div className="bg-red py-3 overflow-hidden whitespace-nowrap select-none">
        <div className="inline-flex animate-ticker">
          {[...tickerItems, ...tickerItems].map((item, i) => (
            <span key={i} className="font-display text-sm tracking-[0.15em] px-6 after:content-['★'] after:ml-5 after:text-white/40">
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* ── SERVICES PREVIEW ── */}
      <section className="py-20 sm:py-28 px-4 sm:px-8 max-w-7xl mx-auto">
        <RevealDiv>
          <SectionTag>What We Do</SectionTag>
          <h2 className="font-display text-[clamp(2.5rem,5vw,5rem)] leading-none tracking-wide mb-14">
            OUR CORE SERVICES
          </h2>
        </RevealDiv>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/[0.07] border border-white/[0.07]">
          {services.map((s, i) => (
            <RevealDiv key={s.title} delay={i * 80}>
              <div className="bg-dark hover:bg-dark-card transition-colors duration-300 p-8 relative group cursor-default h-full">
                {/* Hover bottom bar */}
                <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-red group-hover:w-full transition-all duration-500" />
                {/* Big number bg */}
                <span className="absolute top-4 right-5 font-display text-6xl text-white/[0.035] leading-none pointer-events-none select-none">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div className="text-red mb-5">{s.icon}</div>
                <h3 className="font-condensed font-bold text-lg tracking-[0.06em] uppercase mb-3">{s.title}</h3>
                <p className="text-silver text-sm leading-relaxed">{s.desc}</p>
              </div>
            </RevealDiv>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link to="/services" className="inline-flex items-center gap-2 font-condensed font-bold text-sm tracking-[0.2em] uppercase text-red hover:text-white transition-colors group">
            View All Services
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>

      {/* ── WHY US ── */}
      <section className="bg-dark-card py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <RevealDiv className="relative hidden lg:block">
            <img
              src="https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=700&auto=format&fit=crop&q=80"
              alt="Mechanic at work"
              className="w-full aspect-[4/5] object-cover rounded-sm"
            />
            <img
              src="https://images.unsplash.com/photo-1504222490345-c075b626278a?w=400&auto=format&fit=crop&q=80"
              alt="Tools"
              className="absolute -bottom-6 -right-6 w-[52%] aspect-square object-cover border-4 border-dark rounded-sm"
            />
            <div className="absolute -top-4 -left-4 bg-yellow text-dark font-display text-lg px-5 py-3 tracking-wider">
              Est. 2008
            </div>
          </RevealDiv>

          {/* Content */}
          <div>
            <RevealDiv>
              <SectionTag>Why Choose Us</SectionTag>
              <h2 className="font-display text-[clamp(2.5rem,4vw,4.5rem)] leading-none tracking-wide mb-4">
                BUILT ON TRUST,<br />DRIVEN BY RESULTS
              </h2>
              <p className="text-silver text-sm leading-relaxed mb-6">
                We're not a chain garage. We're your local experts who remember your name and your car's history. Every repair comes with a written guarantee and zero hidden fees.
              </p>
            </RevealDiv>

            <ul className="divide-y divide-white/[0.06]">
              {whyUs.map((item, i) => (
                <RevealDiv key={item.title} delay={i * 100}>
                  <li className="flex gap-4 py-5 items-start">
                    <div className="w-10 h-10 rounded-full bg-red/10 border border-red/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="font-condensed font-bold text-base tracking-wide uppercase mb-1">{item.title}</h4>
                      <p className="text-silver text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </li>
                </RevealDiv>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ── GALLERY ── */}
      <section className="py-20 sm:py-28 px-4 sm:px-8 max-w-7xl mx-auto">
        <RevealDiv>
          <SectionTag>Our Workshop</SectionTag>
          <h2 className="font-display text-[clamp(2.5rem,5vw,5rem)] leading-none tracking-wide mb-10">
            A LOOK INSIDE
          </h2>
        </RevealDiv>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-2 auto-rows-[200px] sm:auto-rows-[260px]">
          {[
            { src: 'https://images.unsplash.com/photo-1625047509168-a7026f36de04?w=800&auto=format&fit=crop&q=80', span: 'lg:col-span-1 lg:row-span-2 col-span-2 row-span-2', alt: 'Car lift' },
            { src: 'https://images.unsplash.com/photo-1530046339160-ce3e530c7d2f?w=500&auto=format&fit=crop&q=80', span: 'col-span-1 row-span-1', alt: 'Tools' },
            { src: 'https://images.unsplash.com/photo-1537984822441-cff330075342?w=500&auto=format&fit=crop&q=80', span: 'col-span-1 row-span-1', alt: 'Tyre' },
            { src: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=500&auto=format&fit=crop&q=80', span: 'col-span-1 row-span-1', alt: 'Engine' },
            { src: 'https://images.unsplash.com/photo-1596742578443-7682ef5251cd?w=500&auto=format&fit=crop&q=80', span: 'col-span-1 row-span-1', alt: 'Diagnostics' },
          ].map(({ src, span, alt }) => (
            <div key={alt} className={`${span} overflow-hidden rounded-sm relative group`}>
              <img src={src} alt={alt} className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110 group-hover:brightness-110 brightness-75" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80" />
            </div>
          ))}
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="bg-dark-steel py-20 sm:py-28 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <RevealDiv>
            <SectionTag>Client Reviews</SectionTag>
            <h2 className="font-display text-[clamp(2.5rem,5vw,5rem)] leading-none tracking-wide mb-12">
              WHAT PEOPLE SAY
            </h2>
          </RevealDiv>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <RevealDiv key={t.name} delay={i * 100}>
                <div className="bg-dark p-7 rounded-sm border-l-2 border-red h-full flex flex-col">
                  <div className="text-yellow text-base mb-4">★★★★★</div>
                  <p className="text-silver text-sm leading-relaxed italic flex-1 mb-6">"{t.text}"</p>
                  <div className="flex items-center gap-3">
                    <img src={t.avatar} alt={t.name} className="w-10 h-10 rounded-full object-cover border-2 border-white/10" />
                    <div>
                      <div className="font-condensed font-bold text-sm tracking-wide uppercase">{t.name}</div>
                      <div className="text-silver text-xs">{t.role}</div>
                    </div>
                  </div>
                </div>
              </RevealDiv>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section className="py-20 sm:py-28 px-4 sm:px-8 relative overflow-hidden">
        <div className="absolute inset-0 grid-line-bg opacity-50 pointer-events-none" />
        <div className="absolute right-0 top-1/2 -translate-y-1/2 font-display text-[14rem] text-white/[0.025] leading-none pointer-events-none select-none hidden xl:block">
          BOOK
        </div>
        <div className="max-w-7xl mx-auto relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h2 className="font-display text-[clamp(2.8rem,6vw,6rem)] leading-none tracking-wide">
              READY TO GET<br /><span className="text-red">FIXED?</span>
            </h2>
            <p className="text-silver text-sm mt-4 max-w-lg">Drop by the workshop or book online. We'll get you back on the road as fast as possible.</p>
          </div>
          <Link to="/contact" className="flex-shrink-0 bg-red hover:bg-red-dark transition-all duration-200 text-white font-condensed font-bold text-base tracking-[0.2em] uppercase px-10 py-5 rounded-sm flex items-center gap-2 group">
            Book a Service
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>
    </>
  )
}
