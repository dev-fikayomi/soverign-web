import { Link } from 'react-router-dom'
import { ArrowUpRight, Home as HomeIcon, CalendarCheck, ShieldCheck, Headphones } from 'lucide-react'
import { GreenRibbon, RibbonShape } from '../components/Decorations'
import InquiryCTA from '../components/InquiryCTA'
import { Reveal, Stagger, StaggerItem, motion } from '../components/Motion'

function ProductHero() {
  return (
    <div className="relative">
      <img src="/Assets/figure.png" alt="Product figure" className="w-full h-auto rounded-2xl object-cover" />
    </div>
  )
}

function ProductFeature({
  name,
  reverse,
  phoneImage,
}: {
  name: 'Foodbank' | 'Go Shortlet'
  reverse?: boolean
  phoneImage?: string
}) {
  const body =
    "Foodbank ensures uninterrupted nutrition, shielding you from financial uncertainty. Our outright provisions grant stable access to wholesome meals, unaffected by life's financial ups and downs. Foodbank ensures uninterrupted nutrition, shielding you from financial uncertainty. Our outright provisions grant stable access to wholesome meals, unaffected by life's financial ups and downs. Foodbank ensures uninterrupted nutrition, shielding you from financial uncertainty. Our outright provisions grant stable access to wholesome meals, unaffected by life's financial ups and downs"
  const text = (
    <div className="flex-1">
      <div className="flex items-center gap-3">
        <span
          className={`flex h-12 w-12 items-center justify-center rounded-xl ${
            name === 'Foodbank' ? 'bg-emerald-500' : 'bg-white/10'
          }`}
        >
          <HomeIcon className="h-6 w-6 text-white" />
        </span>
        <h3 className="font-display text-3xl font-extrabold tracking-tight">
          {name === 'Foodbank' ? 'Foodbank' : 'GO SHORTLET'}
        </h3>
      </div>
      <p className="mt-6 text-sm leading-relaxed text-muted">{body}</p>
    
    </div>
  )
  const phone = (
    <div className="flex flex-1 justify-center">
      <img
        src={phoneImage ?? '/Assets/Group%201707482958.png'}
        alt="Product preview"
        className="h-[460px] w-[260px] rounded-[2.2rem] object-cover shadow-2xl"
      />
    </div>
  )
  return (
    <motion.div
      className={`flex flex-col gap-10 md:flex-row md:items-center ${reverse ? 'md:flex-row-reverse' : ''}`}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, ease: [0.21, 0.5, 0.3, 1] }}
    >
      {text}
      {phone}
    </motion.div>
  )
}

const audiences = [
  'Growing startups',
  'Small and medium-sized',
  'Large corporations',
  'Financial institutions',
  'Operationally complex organizations',
  'State Governments',
  'Public and private sector institutions',
]

export default function OurProducts() {
  return (
    <>
      <section className="relative overflow-hidden bg-hero-radial">
        <RibbonShape className="absolute left-4 top-8 h-16 w-28" />
        <GreenRibbon className="absolute right-4 top-8 h-14 w-28" />
        <Reveal className="container-x py-14 text-center">
          <p className="section-eyebrow">Home/Services</p>
          <h1 className="mt-2 font-display text-4xl font-extrabold sm:text-5xl">Our Products</h1>
          <p className="mx-auto mt-5 max-w-2xl text-muted">
            Our experts will guide you in integrating innovative technology solutions that elevate
            employee satisfaction and streamline benefits administration. By leveraging cutting-edge
            tools, you'll boost engagement
          </p>
        </Reveal>
        <Reveal className="container-x pb-16" delay={0.1}>
          <ProductHero />
        </Reveal>
      </section>

      <section className="bg-ink">
        <div className="container-x space-y-24 py-24">
          <ProductFeature name="Foodbank" reverse phoneImage="/Assets/Group 1707482958.png" />
          <ProductFeature name="Go Shortlet" phoneImage="/Assets/ChatGPT Image May 7, 2026, 01_08_58 PM 1.png" />
        </div>
      </section>

      {/* Who products are for */}
      <section className="bg-ink">
        <div className="container-x pb-24">
          <Reveal>
            <h2 className="text-center font-display text-2xl font-extrabold sm:text-3xl">
              WHO OUR SERVICES/PRODUCTS ARE FOR
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-center text-sm text-muted">
              Sovereign provides services to organizations across industries seeking to operate
              smarter, grow faster, and make better decisions through structured systems and
              data-driven intelligence.
            </p>
          </Reveal>
          <div className="mt-12 grid gap-8 md:grid-cols-2">
            <div className="h-full min-h-[420px] overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-navy-700 to-navy-900 flex items-center justify-center p-8">
              <img
                src="/Assets/Frame%202147225247.png"
                alt="Feature frame"
                className="w-full h-auto object-cover rounded-2xl"
              />
            </div>
            <Stagger className="space-y-3">
              {audiences.map((a) => (
                <StaggerItem key={a}>
                  <a
                    href="#"
                    className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-5 py-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-orange/40"
                  >
                    <span>
                      <span className="block font-medium">{a}</span>
                      <span className="block text-xs text-muted">All sector</span>
                    </span>
                    <ArrowUpRight className="h-5 w-5 text-brand-orange" />
                  </a>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
      </section>

      <InquiryCTA />
    </>
  )
}
