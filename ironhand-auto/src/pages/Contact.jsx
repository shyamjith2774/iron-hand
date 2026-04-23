import { useState } from 'react'
import { Phone, MapPin, Clock, Mail, CheckCircle, Send } from 'lucide-react'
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

const services = ['Engine Diagnostics', 'Brake & Suspension', 'Oil & Fluid Service', 'Transmission Repair', 'AC & Electrical', 'Wheel Alignment', 'Other / Not Sure']

const contactInfo = [
  { icon: <MapPin size={20} className="text-red" />, label: 'Address', value: '47 Garage Lane, Metalford, MF1 2GX' },
  { icon: <Phone size={20} className="text-red" />, label: 'Phone', value: '+44 7700 900 123' },
  { icon: <Mail size={20} className="text-red" />, label: 'Email', value: 'hello@ironhandauto.co.uk' },
  { icon: <Clock size={20} className="text-red" />, label: 'Hours', value: 'Mon–Sat: 8am – 6pm  ·  Sunday: Closed' },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', vehicle: '', service: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = e => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => { setLoading(false); setSubmitted(true) }, 1400)
  }

  const inputClass = 'w-full bg-dark-steel border border-white/10 focus:border-red text-white placeholder-white/25 font-body text-sm px-4 py-3.5 rounded-sm outline-none transition-colors duration-200'

  return (
    <>
      {/* ── HERO ── */}
      <section className="relative pt-36 pb-20 px-4 sm:px-8 overflow-hidden grid-line-bg">
        <div className="max-w-7xl mx-auto relative z-10">
          <SectionTag>Get In Touch</SectionTag>
          <h1 className="font-display text-[clamp(3.5rem,8vw,8rem)] leading-none tracking-wide mb-5">
            LET'S TALK<br /><span className="text-red">ABOUT YOUR CAR</span>
          </h1>
          <p className="text-silver text-base sm:text-lg font-light max-w-xl leading-relaxed">
            Book a service, ask a question, or just drop by. We're always happy to take a look and give you an honest opinion — no obligation.
          </p>
        </div>
        <div className="absolute right-0 bottom-0 font-display text-[22rem] text-white/[0.02] leading-none pointer-events-none select-none hidden xl:block">CALL</div>
      </section>

      {/* ── MAIN CONTENT ── */}
      <section className="py-16 sm:py-24 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[1fr_1.4fr] gap-12 lg:gap-16">

          {/* LEFT – Contact Info */}
          <div className="space-y-8">
            <RevealDiv>
              <h2 className="font-display text-4xl sm:text-5xl tracking-wide leading-none mb-6">
                VISIT THE<br />WORKSHOP
              </h2>
              <p className="text-silver text-sm leading-relaxed">
                Our fully equipped workshop is open 6 days a week. Walk-ins welcome for minor services, or book ahead for guaranteed slot times.
              </p>
            </RevealDiv>

            {/* Info cards */}
            <div className="space-y-4">
              {contactInfo.map((item, i) => (
                <RevealDiv key={item.label} delay={i * 80}>
                  <div className="flex items-start gap-4 p-5 bg-dark-card border border-white/[0.06] rounded-sm hover:border-red/30 transition-colors duration-300">
                    <div className="w-10 h-10 rounded-full bg-red/10 border border-red/25 flex items-center justify-center flex-shrink-0 mt-0.5">
                      {item.icon}
                    </div>
                    <div>
                      <div className="font-condensed font-bold text-xs tracking-[0.2em] uppercase text-silver mb-1">{item.label}</div>
                      <div className="text-white text-sm leading-relaxed">{item.value}</div>
                    </div>
                  </div>
                </RevealDiv>
              ))}
            </div>

            {/* Map embed placeholder */}
            <RevealDiv>
              <div className="relative overflow-hidden rounded-sm border border-white/[0.06] h-60 bg-dark-steel flex items-center justify-center">
                <iframe
                  title="Workshop Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2483.6!2d-0.1276!3d51.5074!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNTHCsDMwJzI2LjYiTiAwwrAwNyc0MC4wIlc!5e0!3m2!1sen!2suk!4v1620000000000"
                  className="absolute inset-0 w-full h-full grayscale opacity-70"
                  style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) grayscale(50%)' }}
                  loading="lazy"
                  allowFullScreen
                />
                <div className="absolute bottom-3 right-3 bg-red text-white font-condensed font-bold text-xs tracking-wider uppercase px-3 py-1.5 rounded-sm z-10">
                  <a href="https://maps.google.com" target="_blank" rel="noreferrer" className="flex items-center gap-1.5">
                    <MapPin size={11} /> Open in Maps
                  </a>
                </div>
              </div>
            </RevealDiv>

            {/* Guarantee badge */}
            <RevealDiv>
              <div className="p-5 border-l-2 border-red bg-red/[0.05] rounded-sm">
                <h4 className="font-condensed font-bold text-sm tracking-wide uppercase text-white mb-1">12-Month Guarantee</h4>
                <p className="text-silver text-xs leading-relaxed">All parts and labour guaranteed for a full 12 months. No fuss, no small print.</p>
              </div>
            </RevealDiv>
          </div>

          {/* RIGHT – Booking Form */}
          <RevealDiv>
            <div className="bg-dark-card border border-white/[0.06] rounded-sm p-8 sm:p-10 relative overflow-hidden">
              {/* Background number */}
              <div className="absolute -right-4 -bottom-6 font-display text-[10rem] text-white/[0.025] leading-none pointer-events-none select-none">
                BOOK
              </div>

              {!submitted ? (
                <>
                  <div className="mb-7">
                    <SectionTag>Booking Form</SectionTag>
                    <h2 className="font-display text-3xl sm:text-4xl tracking-wide leading-none">BOOK A SERVICE</h2>
                    <p className="text-silver text-sm mt-2">We'll confirm your slot within 2 hours during business hours.</p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-4 relative z-10">
                    {/* Row 1 */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="font-condensed text-xs tracking-[0.15em] uppercase text-silver mb-1.5 block">Full Name *</label>
                        <input
                          name="name"
                          required
                          value={form.name}
                          onChange={handleChange}
                          placeholder="John Smith"
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label className="font-condensed text-xs tracking-[0.15em] uppercase text-silver mb-1.5 block">Phone Number *</label>
                        <input
                          name="phone"
                          required
                          type="tel"
                          value={form.phone}
                          onChange={handleChange}
                          placeholder="+44 7700 000 000"
                          className={inputClass}
                        />
                      </div>
                    </div>

                    {/* Email */}
                    <div>
                      <label className="font-condensed text-xs tracking-[0.15em] uppercase text-silver mb-1.5 block">Email Address</label>
                      <input
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        className={inputClass}
                      />
                    </div>

                    {/* Vehicle */}
                    <div>
                      <label className="font-condensed text-xs tracking-[0.15em] uppercase text-silver mb-1.5 block">Vehicle *</label>
                      <input
                        name="vehicle"
                        required
                        value={form.vehicle}
                        onChange={handleChange}
                        placeholder="Make, Model, Year  (e.g. Ford Focus 2019)"
                        className={inputClass}
                      />
                    </div>

                    {/* Service */}
                    <div>
                      <label className="font-condensed text-xs tracking-[0.15em] uppercase text-silver mb-1.5 block">Service Required *</label>
                      <select
                        name="service"
                        required
                        value={form.service}
                        onChange={handleChange}
                        className={`${inputClass} cursor-pointer`}
                      >
                        <option value="" disabled>Select a service...</option>
                        {services.map(s => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </div>

                    {/* Message */}
                    <div>
                      <label className="font-condensed text-xs tracking-[0.15em] uppercase text-silver mb-1.5 block">Additional Details</label>
                      <textarea
                        name="message"
                        rows={4}
                        value={form.message}
                        onChange={handleChange}
                        placeholder="Tell us more about the issue, any warning lights, noises, etc..."
                        className={`${inputClass} resize-none`}
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full bg-red hover:bg-red-dark disabled:opacity-60 transition-all duration-200 text-white font-condensed font-bold text-sm tracking-[0.2em] uppercase py-4 rounded-sm flex items-center justify-center gap-2 group"
                    >
                      {loading ? (
                        <span className="inline-flex items-center gap-2">
                          <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                          </svg>
                          Sending...
                        </span>
                      ) : (
                        <>
                          Send Booking Request
                          <Send size={15} className="group-hover:translate-x-1 transition-transform" />
                        </>
                      )}
                    </button>

                    <p className="text-silver/50 text-xs text-center">
                      By submitting you agree to us contacting you about your booking. No spam, ever.
                    </p>
                  </form>
                </>
              ) : (
                /* Success state */
                <div className="text-center py-12 relative z-10">
                  <div className="w-20 h-20 rounded-full bg-red/10 border border-red/30 flex items-center justify-center mx-auto mb-6">
                    <CheckCircle size={36} className="text-red" />
                  </div>
                  <h3 className="font-display text-4xl tracking-wide mb-3">BOOKING SENT!</h3>
                  <p className="text-silver text-sm leading-relaxed mb-8 max-w-xs mx-auto">
                    Thanks <strong className="text-white">{form.name}</strong>! We've received your request and will confirm your slot within 2 hours.
                  </p>
                  <button
                    onClick={() => { setSubmitted(false); setForm({ name: '', phone: '', email: '', vehicle: '', service: '', message: '' }) }}
                    className="font-condensed font-bold text-xs tracking-[0.2em] uppercase text-red hover:text-white transition-colors border border-red/30 hover:border-red px-6 py-2 rounded-sm"
                  >
                    Book Another Service
                  </button>
                </div>
              )}
            </div>
          </RevealDiv>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="bg-dark-card py-20 sm:py-28 px-4 sm:px-8">
        <div className="max-w-4xl mx-auto">
          <RevealDiv>
            <SectionTag>Common Questions</SectionTag>
            <h2 className="font-display text-[clamp(2.5rem,5vw,4.5rem)] leading-none tracking-wide mb-12">FAQ</h2>
          </RevealDiv>

          <div className="space-y-0 divide-y divide-white/[0.06]">
            {[
              { q: 'Do I need to book in advance?', a: 'For most services, yes — we recommend booking at least a day ahead to guarantee your preferred slot. For quick jobs like oil changes we often have same-day availability. Walk-ins are always welcome for a free assessment.' },
              { q: 'Do you provide a courtesy vehicle?', a: 'We offer a free local drop-off and pick-up service for customers within 5 miles of the workshop, subject to availability. Please mention this when booking.' },
              { q: 'What brands do you service?', a: 'We service all makes and models including European, Japanese, Korean, and American vehicles — from everyday hatchbacks to prestige cars. We use manufacturer-approved diagnostic software for most brands.' },
              { q: 'How long does a typical service take?', a: 'Oil changes and wheel alignments are usually done within the hour. Brake jobs typically take 2–4 hours. Major repairs like transmissions or engine work are quoted with a realistic timeframe — we never rush the job.' },
              { q: 'Is your work guaranteed?', a: 'All our parts and labour come with a 12-month / 12,000-mile guarantee (whichever comes first). If anything goes wrong with our work within that period, we fix it — no charge.' },
            ].map(({ q, a }, i) => (
              <FAQItem key={i} question={q} answer={a} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

function FAQItem({ question, answer }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="py-5">
      <button
        className="w-full flex items-center justify-between gap-4 text-left group"
        onClick={() => setOpen(o => !o)}
      >
        <span className="font-condensed font-bold text-base sm:text-lg tracking-wide uppercase group-hover:text-red transition-colors duration-200">
          {question}
        </span>
        <span className={`text-red text-2xl font-light flex-shrink-0 transition-transform duration-300 ${open ? 'rotate-45' : 'rotate-0'}`}>+</span>
      </button>
      <div className={`overflow-hidden transition-all duration-400 ${open ? 'max-h-48 mt-3' : 'max-h-0'}`}>
        <p className="text-silver text-sm leading-relaxed pr-8">{answer}</p>
      </div>
    </div>
  )
}
