import { Link } from 'react-router-dom'
import { ArrowRight, Code2, Smartphone, Cloud, BarChart3, Lightbulb, Settings, Target } from 'lucide-react'
import { PlusShape } from '../components/Decorations'
import InquiryCTA from '../components/InquiryCTA'
import { Reveal, Stagger, StaggerItem, CountUp, HoverCard, motion } from '../components/Motion'

/* ----------------------------- HERO ----------------------------- */
function Hero() {
  return (
    <section className="relative overflow-hidden bg-hero-radial">
      <span className="glow-orb left-[10%] top-[20%] h-72 w-72 bg-brand-blue/30" />
      <span className="glow-orb right-[8%] top-[40%] h-64 w-64 bg-brand-orange/20" style={{ animationDelay: '4s' }} />
      <div className="container-x relative pt-10 pb-16 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.21, 0.5, 0.3, 1] }}
          className="mx-auto max-w-3xl font-display text-4xl font-extrabold leading-tight sm:text-5xl md:text-6xl"
        >
          Partner With <span className="text-brand-orange">Sovereign Tech</span> For Cutting-edge
          Solutions
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="mx-auto mt-6 max-w-xl text-muted"
        >
          At Sovereign, we design and develop web and mobile applications globally, focusing on outstanding user experience.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-8 flex items-center justify-center gap-4"
        >
          <Link to="/contact" className="btn-orange">
            Get Started
          </Link>
          <Link to="/what-we-do" className="btn-ghost">
            See Our Solutions
          </Link>
        </motion.div>

        {/* Dashboard showcase (replaced with public asset) */}
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.45, ease: [0.21, 0.5, 0.3, 1] }}
          className="relative mx-auto mt-12 w-full max-w-5xl px-4 sm:px-6"
        >
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-navy-800 shadow-2xl">
            <img
              src="/Assets/App.png"
              alt="Sovereign Tech showcase"
              className="w-full h-auto object-cover sm:object-contain block"
            />
          </div>
        </motion.div>
        </div>
      </section>
  )
}

/* --------------------------- CLARITY ---------------------------- */
function Clarity() {
  return (
    <section className="bg-ink">
      <Reveal className="container-x py-20">
        <h2 className="font-display text-3xl font-bold sm:text-4xl">
          <span className="text-white/40">More Than</span> Technology.
        </h2>
        <h3 className="mt-2 font-display text-2xl font-semibold sm:text-3xl">
          We Bring Clarity to Decisions.
        </h3>
        <div className="mt-6 max-w-3xl space-y-4 text-muted">
          <p>
            We develop cutting-edge solutions tailored to your organization's unique needs. At{' '}
            <span className="italic text-brand-orange">Sovereign Tech</span> and Innovations, we help
            your business to the next level
          </p>
          <p className="text-white">
            We don't sell off-the-shelf products.
            <br />
            We work alongside teams to solve real business problems.
          </p>
        </div>

        {/* Who we are band */}
        <div className="mt-12 flex flex-col gap-6 md:flex-row md:items-start">
          <span className="shrink-0 text-sm font-semibold text-white/60 md:pt-1">Who We Are</span>
          <p className="max-w-3xl text-white/90">
            Sovereign Tech &amp; Innovations was founded on a simple belief: technology should empower
            progress, not complicate it. Guided by experienced professionals, we focus on delivering
            solutions rooted in clarity, innovation, and trust — helping organizations grow, adapt,
            and lead with confidence.
          </p>
        </div>
      </Reveal>
    </section>
  )
}

/* ---------------------------- STATS ----------------------------- */
const stats = [
  { big: '2020', title: 'Year of establishment', sub: 'More than 10 years in the field' },
  { big: '10+', title: 'Projects are launched', sub: 'A lot of projects are done' },
  { big: '95%', title: 'Client Retention Rate', sub: 'These people love us' },
  { big: '5+', title: 'Services', sub: 'What we do right now' },
]
function Stats() {
  return (
    <section className="bg-ink">
      <div className="container-x pb-20">
        <Stagger className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s) => (
            <StaggerItem key={s.title}>
              <div className="font-display text-5xl font-extrabold">
                <CountUp value={s.big} />
              </div>
              <div className="mt-2 font-semibold">{s.title}</div>
              <div className="text-sm text-muted">{s.sub}</div>
              <div className="mt-4 flex -space-x-2">
                {[0, 1, 2].map((i) => (
                  <span
                    key={i}
                    className="h-8 w-8 rounded-full border-2 border-ink bg-gradient-to-br from-brand-blue to-brand-orange"
                  />
                ))}
              </div>
            </StaggerItem>
          ))}
        </Stagger>
        <Reveal className="mt-12 text-center" delay={0.1}>
          <Link
            to="/who-we-are"
            className="inline-flex items-center gap-2 rounded-full bg-brand-blue px-7 py-3 font-semibold transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110"
          >
            More <ArrowRight className="h-4 w-4" />
          </Link>
        </Reveal>
      </div>
    </section>
  )
}

/* -------------------------- WHAT WE DO --------------------------- */
const whatWeDo = [
  {
    title: 'NEXT LEVEL E-COMMERCE SOLUTIONS',
    body: 'Our team builds fast-loading, high-converting headless eCommerce websites for enterprise brands, driving their growth in the competitive digital landscape.',
  },
  {
    title: 'WEBSITE DESIGN & DEVELOPMENT',
    body: 'We create beautiful websites that deliver top-notch experiences, keeping your users engaged and satisfied.',
  },
  {
    title: 'CUSTOM SOFTWARE SOLUTIONS',
    body: 'We partner with startups and global enterprises to design and develop custom web and mobile applications that move their business forward.',
  },
  {
    title: 'STRATEGIC PARTNERSHIPS',
    body: 'Our team builds fast-loading, high-converting headless eCommerce websites for enterprise brands, driving their growth in the competitive digital landscape.',
  },
]
function WhatWeDoCards() {
  return (
    <section className="bg-navy-fade">
      <div className="container-x py-20 text-center">
        <Reveal>
          <h2 className="font-display text-3xl font-bold sm:text-4xl">What We Do</h2>
          <p className="mx-auto mt-3 max-w-xl text-muted">
            We develop cutting-edge solutions tailored to your organization's unique needs.
          </p>
        </Reveal>
        <Stagger className="mt-12 grid gap-6 text-left md:grid-cols-3">
          {whatWeDo.slice(0, 3).map((c) => (
            <StaggerItem key={c.title}>
              <Card {...c} />
            </StaggerItem>
          ))}
        </Stagger>
        <Stagger className="mt-6 grid gap-6 text-left md:grid-cols-3">
          <StaggerItem>
            <Card {...whatWeDo[3]} />
          </StaggerItem>
        </Stagger>
      </div>
    </section>
  )
}
function Card({ title, body }: { title: string; body: string }) {
  return (
    <HoverCard className="glass-card h-full p-7">
      <h3 className="font-display text-base font-bold tracking-wide">{title}</h3>
      <p className="mt-4 text-sm leading-relaxed text-muted">{body}</p>
    </HoverCard>
  )
}

/* ----------------------- PRODUCT HIGHLIGHTS ---------------------- */
function ProductHighlights() {
  return (
    <section className="bg-ink">
      <div className="container-x py-20">
        <Reveal>
          <h2 className="text-center font-display text-3xl font-bold sm:text-4xl">Product Highlights</h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-muted">
            Partner with our experts to create a workplace that thrives. We collaborate closely with
            you to understand your organization's unique challenges and goals, developing customized
            solutions that drive innovative strategies, measurable results, enhanced employee
            engagement,
          </p>
        </Reveal>
        <Stagger className="no-scrollbar mt-12 flex gap-6 overflow-x-auto pb-4">
          <ProductCard
            name="Foodbank"
            tagline="From Food Insecurity, Stronger Communities."
            from="from-emerald-700/40"
            image="/Assets/Rectangle%2034625583.png"
          />
          <ProductCard
           image="/Assets/Rectangle 34625584.png"
            name="Go Shortlet"
            tagline="The smart way to find, book, and experience the finest shortlets across Nigeria."
            from="from-fuchsia-700/30"
          />
            <ProductCard
           image="/Assets/Rectangle%2034625583.png"
            name="Go Shortlet"
            tagline="The smart way to find, book, and experience the finest shortlets across Nigeria."
            from="from-fuchsia-700/30"
          />
          <ProductCard name="Sovereign" tagline="Innovating today. Empowering tomorrow." from="from-emerald-700/40" />
        </Stagger>
      </div>
    </section>
  )
}
function ProductCard({ name,  image }: { name: string; tagline: string; from: string; image?: string }) {
  return (
    <StaggerItem className="min-w-[400px] flex-1">
     
        {image ? (
          <div className="mb-4 overflow-hidden rounded-md">
            <img src={image} alt={`${name} image`} className="w-full h-60 object-cover" />
          </div>
        ) : null}
       
       
    </StaggerItem>
  )
}

/* ----------------------- EXPERTISE / BORDERS --------------------- */
function Expertise() {
  return (
    <section className="bg-ink">
      <div className="container-x grid gap-12 py-16 md:grid-cols-2">
        <Reveal>
          <h2 className="font-display text-3xl font-bold sm:text-4xl">
            Expertise Without Borders: Collaborate with Us
          </h2>
          <p className="mt-6 max-w-md text-muted">
            We develop cutting-edge solutions tailored to your organization's unique needs.
          </p>
        </Reveal>
        <Reveal delay={0.15} className="space-y-5 text-sm">
          <p className="text-white/90">
            Collaborate with our diverse team of experts across different professions to solve Your
            work place problem
          </p>
          <p className="text-muted">Reports that describe the past but don't guide the future</p>
          <div>
            <p className="font-semibold text-brand-orange">Let Help You identify Challenges</p>
            <p className="text-muted">Our Team is read to jump in as per Your request to analyses and identify problem</p>
          </div>
          <div>
            <p className="font-semibold text-brand-orange">And Solve Them</p>
            <p className="text-muted">We propose and provide solution to the problem respectively.</p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/* ----------------------- WHY CHOOSE SOVEREIGN -------------------- */
const why = [
  { t: 'Team of experts', d: 'Our team of experts has years of experience in workplace well-being and employee benefits.' },
  { t: 'Innovative Solutions', d: "We develop cutting-edge solutions tailored to your organization's unique needs." },
  { t: 'Personalized Support', d: 'Our dedicated team provides ongoing support and guidance.' },
  { t: 'Proven Results', d: 'Our solutions drive measurable improvements in employee satisfaction and productivity.' },
  { t: 'Collaborative Approach', d: 'We work closely with your team to ensure seamless integration.' },
]
function WhyChoose() {
  return (
    <section className="bg-navy-fade">
      <div className="container-x py-20">
        <Reveal>
          <h2 className="text-center font-display text-3xl font-bold sm:text-4xl">
            Why Choose <span className="text-brand-orange">Sovereign</span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-center text-muted">
            we're dedicated to helping organizations like yours thrive. Discover why we're the trusted
            partner for workplace well-being solutions
          </p>
        </Reveal>
        <Stagger className="mt-12 grid gap-5 md:grid-cols-2">
          {why.slice(0, 2).map((w) => (
            <StaggerItem key={w.t}>
              <WhyCard {...w} />
            </StaggerItem>
          ))}
        </Stagger>
        <Stagger className="mt-5 grid gap-5 md:grid-cols-3">
          {why.slice(2).map((w) => (
            <StaggerItem key={w.t}>
              <WhyCard {...w} />
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}
function WhyCard({ t, d }: { t: string; d: string }) {
  return (
    <HoverCard className="glass-card h-full p-7">
      <p className="text-sm text-muted">{d}</p>
      <h3 className="mt-6 font-display text-xl font-bold">{t}</h3>
    </HoverCard>
  )
}

/* ----------------------- WORKING PROCESS ------------------------- */
const process = [
  { Icon: BarChart3, t: 'Problem Identification', d: 'We start by identifying real-world challenges faced by employees and employers, conducting in-depth research and market analysis to pinpoint pain points and unmet needs.' },
  { Icon: Lightbulb, t: 'Innovative Solution Design', d: 'Our team of experts collaborates to design and develop innovative, user-centered technology solutions that directly address the identified problems.' },
  { Icon: Settings, t: 'User Feedback Integration', d: 'We continually refine our solutions by actively incorporating user feedback, ensuring that our products remain in sync with evolving user needs and preferences.' },
  { Icon: Target, t: 'Strategic Partnerships', d: 'We collaborate by actively incorporating user feedback, ensuring products remain in sync with evolving user preferences.' },
]
function WorkingProcess() {
  return (
    <section className="bg-ink">
      <div className="container-x py-20">
        <Reveal>
          <h2 className="text-center font-display text-3xl font-bold sm:text-4xl">Our Working Process</h2>
          <p className="mx-auto mt-3 max-w-xl text-center text-muted">
            How We Collaborate with You to Achieve Workplace Excellence
          </p>
        </Reveal>
        <Stagger className="no-scrollbar mt-12 flex gap-6 overflow-x-auto pb-4">
          {process.map(({ Icon, t, d }) => (
            <StaggerItem key={t} className="min-w-[280px] flex-1">
              <HoverCard className="glass-card group h-full p-7">
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-brand-orange/40 bg-brand-orange/10 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
                  <Icon className="h-5 w-5 text-brand-orange" />
                </span>
                <h3 className="mt-5 font-display text-lg font-bold">{t}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{d}</p>
              </HoverCard>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <Clarity />
      <Stats />
      <WhatWeDoCards />
      <ProductHighlights />
      <Expertise />
      <WhyChoose />
      <WorkingProcess />
      <div className="relative bg-ink">
        <PlusShape className="absolute left-8 top-10 h-8 w-8 animate-float" />
        <InquiryCTA />
      </div>
    </>
  )
}
