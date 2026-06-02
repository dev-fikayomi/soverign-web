import { Link } from 'react-router-dom'
import { ArrowUpRight, Home as HomeIcon, CalendarCheck, ShieldCheck, Headphones } from 'lucide-react'
import { PlusShape, TriangleShape, GreenRibbon, RibbonShape } from '../components/Decorations'
import InquiryCTA from '../components/InquiryCTA'
import { Reveal, Stagger, StaggerItem, motion } from '../components/Motion'

function ProductHero() {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-navy-700 via-navy-800 to-navy-900 p-8 md:p-12">
      <TriangleShape className="absolute -right-2 top-1/2 h-12 w-12 -translate-y-1/2" />
      <PlusShape className="absolute left-2 top-1/2 h-7 w-7" />
      <div className="grid items-center gap-8 md:grid-cols-2">
        <div>
          <div className="flex items-center gap-2 text-sm font-semibold text-white/70">
            <span className="text-brand-orange">SOVEREIGN</span> TECH &amp; INNOVATION
          </div>
          <p className="mt-6 text-xs font-semibold uppercase tracking-widest text-fuchsia-300">
            Our Product
          </p>
          <div className="mt-2 flex items-center gap-3">
            <span className="rounded-lg bg-fuchsia-500/20 p-2">
              <HomeIcon className="h-6 w-6 text-fuchsia-300" />
            </span>
            <h3 className="font-display text-3xl font-extrabold">Go Shortlet</h3>
          </div>
          <p className="mt-4 max-w-sm text-sm text-muted">
            The smart way to find, book, and experience the finest shortlets across Nigeria and
            beyond.
          </p>
          <div className="mt-6 flex flex-wrap gap-5 text-xs text-white/70">
            {(
              [
                { Icon: HomeIcon, t: 'Verified Properties' },
                { Icon: CalendarCheck, t: 'Instant Booking' },
                { Icon: ShieldCheck, t: 'Secure Payments' },
                { Icon: Headphones, t: '24/7 Support' },
              ] as const
            ).map(({ Icon, t }) => (
              <span key={t} className="flex items-center gap-1.5">
                <Icon className="h-4 w-4 text-fuchsia-300" /> {t}
              </span>
            ))}
          </div>
          <p className="mt-8 text-[11px] text-white/40">Innovating today. Empowering tomorrow.</p>
        </div>
        <div className="relative h-56 rounded-xl border border-white/10 bg-white/5 md:h-72">
          <div className="absolute inset-4 rounded-lg bg-gradient-to-br from-fuchsia-500/20 to-navy-900" />
        </div>
      </div>
    </div>
  )
}

function ProductFeature({
  name,
  reverse,
}: {
  name: 'Foodbank' | 'Go Shortlet'
  reverse?: boolean
}) {
  const body =
    "Foodbank ensures uninterrupted nutrition, shielding you from financial uncertainty. Our flexible loans provide stable access to wholesome meals, unaffected by life's financial ups and downs. Foodbank ensures uninterrupted nutrition, shielding you from financial uncertainty. Our flexible loans provide stable access to wholesome meals, unaffected by life's financial ups and downs. Foodbank ensures uninterrupted nutrition, shielding you from financial uncertainty. Our flexible loans provide stable access to wholesome meals, unaffected by life's financial ups and downs."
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
      <button className="btn-orange mt-6">More</button>
    </div>
  )
  const phone = (
    <div className="flex flex-1 justify-center">
      <div className="relative h-[460px] w-[230px] animate-float rounded-[2.2rem] border-[6px] border-navy-600 bg-navy-900 shadow-2xl">
        <div className="absolute left-1/2 top-2 h-1.5 w-16 -translate-x-1/2 rounded-full bg-white/20" />
        <div className="absolute inset-3 top-6 overflow-hidden rounded-2xl bg-gradient-to-b from-navy-700 to-navy-900">
          <div className="h-24 bg-gradient-to-br from-brand-blue/40 to-fuchsia-500/30" />
          <div className="space-y-2 p-3">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-12 rounded-lg bg-white/5" />
            ))}
          </div>
        </div>
      </div>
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
            tools, you'll boost engagemen
          </p>
        </Reveal>
        <Reveal className="container-x pb-16" delay={0.1}>
          <ProductHero />
        </Reveal>
      </section>

      <section className="bg-ink">
        <div className="container-x space-y-24 py-24">
          <ProductFeature name="Foodbank" reverse />
          <ProductFeature name="Go Shortlet" />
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
            <div className="h-full min-h-[420px] overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-navy-700 to-navy-900">
              <div className="flex h-full items-end justify-center gap-2 p-8">
                {[0, 1, 2].map((i) => (
                  <div key={i} className="flex flex-col items-center">
                    <span className="h-14 w-14 rounded-full bg-white/15" />
                    <span className="mt-2 h-24 w-12 rounded-t-xl bg-white/10" />
                  </div>
                ))}
              </div>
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
