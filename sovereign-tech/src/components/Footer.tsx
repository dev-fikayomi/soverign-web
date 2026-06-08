import { Link } from 'react-router-dom'
import { Facebook, Github, Twitter } from 'lucide-react'


const usefulLinks = [
  { label: 'Who We Are', to: '/who-we-are' },
  { label: 'What We Do', to: '/what-we-do' },
  { label: 'Our Products', to: '/our-products' },
]
const helpLinks = [
  { label: 'Contact Us', to: '/contact' },
  { label: 'Customer Service', to: '/contact' },
]

function Social({ children }: { children: React.ReactNode }) {
  return (
    <a
      href="#"
      className="flex h-9 w-9 items-center justify-center rounded-full border border-brand-orange/70 text-brand-orange transition hover:bg-brand-orange hover:text-white"
    >
      {children}
    </a>
  )
}

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-ink">
      <div className="container-x py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:pr-8">
             {/* Logo */}
        <Link to="/" className="shrink-0">
          <img src="/Assets/SoverrAsset.png" alt="Sovereign logo" className="h-8 w-auto" />
           <span className="font-display text-xl font-bold">Sovereign Tech</span>
        </Link>

          
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
              At Sovereign Technology and Innovation Limited, our big idea is to revolutionize access
              to essentials for working individual
            </p>
          </div>

          {/* Useful links */}
          <div>
            <h4 className="font-display text-lg font-bold text-brand-orange">Useful Links</h4>
            <ul className="mt-5 space-y-4 text-sm text-muted">
              {usefulLinks.map((l) => (
                <li key={l.label}>
                  <Link to={l.to} className="transition hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Help */}
          <div>
            <h4 className="font-display text-lg font-bold text-brand-orange">Help</h4>
            <ul className="mt-5 space-y-4 text-sm text-muted">
              {helpLinks.map((l) => (
                <li key={l.label}>
                  <Link to={l.to} className="transition hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4 className="font-display text-lg font-bold text-brand-orange">Connect With Us</h4>
            <div className="mt-5 space-y-4 text-sm text-muted">
              <p>G &amp; M Place, Igbo-Efon, Lekki, Lagos, Nigeria.</p>
              <p>1703 Rockhill Rd, #6311, McKinney TX 75069, U.S.A.</p>
              <p>+2349159855709</p>
              <p>cs@sovereigntechltd.com</p>
            </div>
          </div>
        </div>

        <hr className="my-8 border-white/10" />

        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-sm text-muted">© 2025 Sovereign. All rights reserved, Sovereign</p>
          <div className="flex items-center gap-3">
            <Social>
              <Facebook className="h-4 w-4" />
            </Social>
            <Social>
              <Github className="h-4 w-4" />
            </Social>
            <Social>
              <Twitter className="h-4 w-4" />
            </Social>
            <Social>
              <span className="text-sm font-bold">G</span>
            </Social>
          </div>
        </div>
      </div>
    </footer>
  )
}
