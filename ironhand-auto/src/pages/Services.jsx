import { Link } from 'react-router-dom'
import { Zap, Circle, Droplets, Settings, Wind, Wrench, ArrowRight, CheckCircle, Clock, DollarSign } from 'lucide-react'
import SectionTag from '../components/SectionTag'
import useScrollReveal from '../components/useScrollReveal'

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

const services = [
  {
    icon: <Zap size={36} />,
    title: 'Engine Diagnostics',
    tagline: 'Find the problem before you pay for anything.',
    price: 'From £49',
    duration: '1–2 hrs',
    desc: 'Our technicians use state-of-the-art OBD-II scanners combined with experienced manual inspection to pinpoint faults with precision. We never guess — we diagnose, explain, and quote before lifting a wrench.',
    includes: [
      'Full OBD-II fault code scan',
      'Live data stream analysis',
      'Visual engine bay inspection',
      'Written diagnostic report',
      'Repair quote provided',
    ],
    img: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=700&auto=format&fit=crop&q=80',
  },
  {
    icon: <Circle size={36} />,
    title: 'Brake & Suspension',
    tagline: 'Safety isn\'t optional. Neither is our precision.',
    price: 'From £79',
    duration: '2–4 hrs',
    desc: 'From squealing brakes to a bumpy ride, we handle every aspect of your braking and suspension system. We use OEM-quality parts and perform road tests after every service to guarantee your safety.',
    includes: [
      'Brake pad & disc inspection/replacement',
      'Caliper service and bleed',
      'Shock absorber & strut assessment',
      'Suspension bush and ball joint check',
      'Post-repair road test',
    ],
    img: 'https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?w=700&auto=format&fit=crop&q=80',
  },
  {
    icon: <Droplets size={36} />,
    title: 'Oil & Fluid Service',
    tagline: 'The simplest maintenance with the biggest impact.',
    price: 'From £39',
    duration: '30–60 min',
    desc: 'Regular fluid maintenance is the single best thing you can do for your engine. We use the correct grade oil for your vehicle and top up or flush all ancillary fluids in one visit.',
    includes: [
      'Engine oil & filter change',
      'Coolant system check & top-up',
      'Brake fluid condition test',
      'Power steering fluid check',
      'Transmission fluid inspection',
    ],
    img: 'https://images.unsplash.com/photo-1487754180451-c456f719a1fc?w=700&auto=format&fit=crop&q=80',
  },
  {
    icon: <Settings size={36} />,
    title: 'Transmission Repair',
    tagline: 'Complex gearbox problems? We\'ve seen it all.',
    price: 'From £199',
    duration: '1–3 days',
    desc: 'Transmission issues are serious — and expensive if left untreated. Our certified transmission specialists handle everything from fluid services to full rebuilds on both manual and automatic gearboxes.',
    includes: [
      'Transmission fluid change & filter',
      'Clutch inspection & replacement',
      'Gearbox rebuild (manual & auto)',
      'Torque converter service',
      'Road test & adjustment',
    ],
    img: 'https://images.unsplash.com/photo-1596742578443-7682ef5251cd?w=700&auto=format&fit=crop&q=80',
  },
  {
    icon: <Wind size={36} />,
    title: 'AC & Electrical',
    tagline: 'Cool air and live electrics — sorted.',
    price: 'From £59',
    duration: '1–3 hrs',
    desc: 'Whether your AC is blowing warm air or your dashboard has warning lights, we have the equipment and expertise to diagnose and fix it. We handle everything from re-gas to full compressor replacement and complex wiring faults.',
    includes: [
      'AC performance & leak test',
      'Refrigerant re-gas (R134a / R1234yf)',
      'Compressor & condenser inspection',
      'Battery health & charging check',
      'Electrical fault tracing & repair',
    ],
    img: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=700&auto=format&fit=crop&q=80',
  },
  {
    icon: <Wrench size={36} />,
    title: 'Wheel Alignment',
    tagline: 'Straight roads deserve straight wheels.',
    price: 'From £49',
    duration: '45–90 min',
    desc: 'Misaligned wheels cause uneven tyre wear, poor fuel economy, and dangerous handling. Our laser alignment system measures and corrects all four wheels to manufacturer specifications.',
    includes: [
      '4-wheel laser alignment check',
      'Caster, camber & toe adjustment',
      'Tyre pressure check & inflation',
      'Visual suspension inspection',
      'Printed before/after alignment report',
    ],
    img: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=700&auto=format&fit=crop&q=80',
  },
]

const processSteps = [
  { num: '01', title: 'Book Online or Call', desc: 'Tell us your vehicle details and what\'s wrong. We\'ll confirm a same-day or next-day slot.' },
  { num: '02', title: 'We Diagnose', desc: 'Our certified technicians inspect and scan your vehicle thoroughly before recommending any repairs.' },
  { num: '03', title: 'You Approve the Quote', desc: 'We present a clear, itemised written quote. Work only begins once you\'ve given the go-ahead.' },
  { num: '04', title: 'We Fix It Right', desc: 'Repairs are completed using quality parts, covered by our 12-month parts and labour guarantee.' },
]

export default function Services() {
  return (
    <>
      {/* ── HERO ── */}
      <section className="relative pt-36 pb-20 px-4 sm:px-8 overflow-hidden grid-line-bg">
        <div className="max-w-7xl mx-auto relative z-10">
          <SectionTag>What We Offer</SectionTag>
          <h1 className="font-display text-[clamp(3.5rem,8vw,8rem)] leading-none tracking-wide mb-5">
            OUR <span className="text-red">SERVICES</span>
          </h1>
          <p className="text-silver text-base sm:text-lg font-light max-w-xl leading-relaxed">
            From quick oil changes to full engine rebuilds — every job is treated with the same care and expertise. No shortcuts. No surprises.
          </p>
        </div>
        <div className="absolute right-0 bottom-0 font-display text-[22rem] text-white/[0.02] leading-none pointer-events-none select-none hidden xl:block">
          FIX
        </div>
      </section>

      {/* ── SERVICE CARDS ── */}
      <section className="py-16 sm:py-24 px-4 sm:px-8 max-w-7xl mx-auto space-y-20 sm:space-y-32">
        {services.map((s, i) => {
          const isEven = i % 2 === 0
          return (
            <RevealDiv key={s.title}>
              <div className={`grid grid-cols-1 lg:grid-cols-2 gap-0 rounded-sm overflow-hidden ${isEven ? '' : 'lg:flex lg:flex-row-reverse'}`}>
                {/* Image */}
                <div className="relative overflow-hidden h-72 lg:h-auto min-h-[320px]">
                  <img
                    src={s.img}
                    alt={s.title}
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark/70 via-dark/10 to-transparent" />
                  {/* Price & duration badges */}
                  <div className="absolute bottom-4 left-4 flex gap-2">
                    <span className="bg-red text-white font-condensed font-bold text-xs tracking-wider uppercase px-3 py-1.5 flex items-center gap-1.5">
                      <DollarSign size={12} /> {s.price}
                    </span>
                    <span className="bg-dark/80 backdrop-blur text-white font-condensed text-xs tracking-wider uppercase px-3 py-1.5 flex items-center gap-1.5 border border-white/10">
                      <Clock size={12} /> {s.duration}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="bg-dark-card p-8 sm:p-12 flex flex-col justify-center border border-white/[0.06]">
                  <div className="text-red mb-4">{s.icon}</div>
                  <div className="font-condensed text-xs font-bold tracking-[0.25em] uppercase text-red mb-2">Service {String(i + 1).padStart(2, '0')}</div>
                  <h2 className="font-display text-4xl sm:text-5xl tracking-wide leading-none mb-2">{s.title}</h2>
                  <p className="text-yellow font-condensed text-sm tracking-wide mb-4 italic">{s.tagline}</p>
                  <p className="text-silver text-sm leading-relaxed mb-7">{s.desc}</p>

                  <div className="mb-7">
                    <h4 className="font-condensed font-bold text-xs tracking-[0.2em] uppercase text-white mb-3">What's Included</h4>
                    <ul className="space-y-2">
                      {s.includes.map(item => (
                        <li key={item} className="flex items-center gap-2.5 text-sm text-silver">
                          <CheckCircle size={14} className="text-red flex-shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link to="/contact" className="self-start bg-red hover:bg-red-dark transition-all duration-200 text-white font-condensed font-bold text-sm tracking-[0.18em] uppercase px-7 py-3 rounded-sm flex items-center gap-2 group">
                    Book This Service
                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </RevealDiv>
          )
        })}
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="bg-dark-card py-20 sm:py-28 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <RevealDiv>
            <SectionTag>Our Process</SectionTag>
            <h2 className="font-display text-[clamp(2.5rem,5vw,5rem)] leading-none tracking-wide mb-16">
              HOW IT WORKS
            </h2>
          </RevealDiv>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
            {/* Connecting line */}
            <div className="hidden lg:block absolute top-10 left-[12.5%] right-[12.5%] h-px bg-red/30 z-0" />

            {processSteps.map((step, i) => (
              <RevealDiv key={step.num} delay={i * 120}>
                <div className="relative z-10 flex flex-col items-start">
                  <div className="w-16 h-16 rounded-full bg-red/10 border border-red/40 flex items-center justify-center mb-5">
                    <span className="font-display text-2xl text-red">{step.num}</span>
                  </div>
                  <h3 className="font-condensed font-bold text-lg tracking-wide uppercase mb-2">{step.title}</h3>
                  <p className="text-silver text-sm leading-relaxed">{step.desc}</p>
                </div>
              </RevealDiv>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 sm:py-24 px-4 sm:px-8 relative overflow-hidden">
        <div className="absolute inset-0 grid-line-bg opacity-50 pointer-events-none" />
        <div className="max-w-7xl mx-auto relative z-10 text-center">
          <RevealDiv>
            <h2 className="font-display text-[clamp(3rem,6vw,6.5rem)] leading-none tracking-wide mb-4">
              NOT SURE WHAT<br /><span className="text-red">YOU NEED?</span>
            </h2>
            <p className="text-silver text-sm max-w-md mx-auto mb-8 leading-relaxed">
              Just bring your car in or give us a call. We'll diagnose it and explain everything in plain English — no jargon, no pressure.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/contact" className="bg-red hover:bg-red-dark transition-all duration-200 text-white font-condensed font-bold text-sm tracking-[0.2em] uppercase px-8 py-4 rounded-sm flex items-center gap-2 group">
                Contact Us
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <a href="tel:+447700900123" className="border border-white/25 hover:border-white transition-all duration-200 text-white font-condensed font-bold text-sm tracking-[0.2em] uppercase px-8 py-4 rounded-sm">
                Call Now
              </a>
            </div>
          </RevealDiv>
        </div>
      </section>
    </>
  )
}
