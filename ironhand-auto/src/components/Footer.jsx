import { Link } from 'react-router-dom'
import { Phone, MapPin, Clock, Facebook, Instagram, Twitter } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-[#080808] border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand */}
        <div className="lg:col-span-1">
          <Link to="/" className="font-display text-2xl tracking-widest text-white block mb-4">
            IRON<span className="text-red">HAND</span> AUTO
          </Link>
          <p className="text-silver text-sm leading-relaxed mb-5">
            Your trusted local mechanic since 2008. ASE Certified, honest pricing, guaranteed results.
          </p>
          <div className="flex gap-3">
            {[Facebook, Instagram, Twitter].map((Icon, i) => (
              <a key={i} href="#" className="w-9 h-9 border border-white/10 rounded-sm flex items-center justify-center text-silver hover:text-white hover:border-red hover:bg-red/10 transition-all duration-200">
                <Icon size={15} />
              </a>
            ))}
          </div>
        </div>

        {/* Quick links */}
        <div>
          <h4 className="font-condensed font-bold text-sm tracking-[0.2em] uppercase text-white mb-5">Quick Links</h4>
          <ul className="space-y-3">
            {[
              { to: '/', label: 'Home' },
              { to: '/services', label: 'Services' },
              { to: '/contact', label: 'Contact Us' },
              { to: '/contact', label: 'Book a Service' },
            ].map(({ to, label }) => (
              <li key={label}>
                <Link to={to} className="text-silver text-sm hover:text-red transition-colors duration-200 flex items-center gap-2">
                  <span className="w-3 h-px bg-red/50 inline-block" />
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div>
          <h4 className="font-condensed font-bold text-sm tracking-[0.2em] uppercase text-white mb-5">Services</h4>
          <ul className="space-y-3">
            {['Engine Diagnostics', 'Brake & Suspension', 'Oil & Fluid', 'Transmission', 'AC & Electrical', 'Wheel Alignment'].map(s => (
              <li key={s}>
                <Link to="/services" className="text-silver text-sm hover:text-red transition-colors duration-200 flex items-center gap-2">
                  <span className="w-3 h-px bg-red/50 inline-block" />
                  {s}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-condensed font-bold text-sm tracking-[0.2em] uppercase text-white mb-5">Contact</h4>
          <ul className="space-y-4">
            <li className="flex items-start gap-3 text-silver text-sm">
              <MapPin size={16} className="text-red mt-0.5 flex-shrink-0" />
              47 Garage Lane, Metalford, MF1 2GX
            </li>
            <li className="flex items-center gap-3 text-silver text-sm">
              <Phone size={16} className="text-red flex-shrink-0" />
              +44 7700 900 123
            </li>
            <li className="flex items-start gap-3 text-silver text-sm">
              <Clock size={16} className="text-red mt-0.5 flex-shrink-0" />
              <span>Mon–Sat: 8am – 6pm<br />Sunday: Closed</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/[0.05] py-5 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-3 text-silver text-xs">
          <p>© 2025 IronHand Auto. All rights reserved.</p>
          <div className="flex gap-5">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
