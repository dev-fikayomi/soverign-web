import { PlusShape, TriangleShape } from '../components/Decorations'
import InquiryCTA from '../components/InquiryCTA'
import { Reveal, Stagger, StaggerItem, CountUp, motion } from '../components/Motion'

const stats = [
  { big: '2011', title: 'Year of establishment', sub: 'More than 10 years in the field' },
  { big: '10+', title: 'Projects are launched', sub: 'A lot of projects are done' },
  { big: '95%', title: 'Client Retention Rate', sub: 'These people love us' },
  { big: '5+', title: 'Services', sub: 'What we do right now' },
]

function TeamPhoto({ className = '' }: { className?: string }) {
  // Stylized placeholder standing in for the team photography in the mockup.
  return (
    <div
      className={`overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-navy-700 to-navy-900 ${className}`}
    >
      <div className="flex h-full w-full items-end justify-center gap-2 p-6">
        {[0, 1, 2, 3, 4].map((i) => (
          <div key={i} className="flex flex-col items-center">
            <span className="h-10 w-10 rounded-full bg-white/15" />
            <span className="mt-1 h-16 w-8 rounded-t-lg bg-white/10" />
          </div>
        ))}
      </div>
    </div>
  )
}

export default function WhoWeAre() {
  return (
    <>
      {/* Header */}
      <section className="relative overflow-hidden bg-hero-radial py-5">
        <TriangleShape className="absolute right-10 top-24 h-14 w-14 animate-float" />
        <PlusShape className="absolute left-8 top-40 h-8 w-8" />
        <Reveal className="container-x py-14 text-center">
          <p className="section-eyebrow">Home/About</p>
          <h1 className="mt-2 font-display text-4xl font-extrabold sm:text-5xl">Who We Are</h1>
          <p className="mx-auto mt-5 mb-5
           max-w-2xl text-muted">
            Sovereign Tech &amp; Innovations was founded on a simple belief: technology should empower
            progress, not complicate it. Guided by experienced professionals, we focus on delivering
            solutions rooted in clarity, innovation, and trust — helping organizations grow, adapt,
            and lead with confidence.
          </p>
        </Reveal>
      </section>

      {/* About + photos */}
      <section className="bg-hero-radial">
        <div className="container-x grid gap-12 pb-20 md:grid-cols-2 mt-5">
          <Reveal>
            <h2 className="font-display text-2xl font-bold sm:text-3xl mt-5">Everything About Sovereign</h2>
            <div className="mt-6 space-y-5 text-justify text-sm leading-relaxed text-muted">
              <p>
                At Sovereign Technology and Innovation Limited, our guiding principle is the
                innovative application of technology to solve pressing real-world issues. We have
                embraced a powerful mission: to enhance the lives of dedicated individuals,
                significantly influencing their everyday experiences.
              </p>
              <p>
                Our relentless pursuit of employee well-being and convenience underscores our
                unwavering commitment to progress, epitomized by our pioneering product, Foodbank.
              </p>
              <p>
                We envision a future where essential resources are effortlessly accessible, and
                workplaces are hubs of contentment and productivity. In our steadfast pursuit of this
                vision, we aim to lead as trailblazers, setting new standards with groundbreaking
                solutions that not only redefine the modern workplace but also inspire a broader
                global transformation toward a more empowered, fulfilled workforce.
              </p>
            </div>
          </Reveal>
         <motion.div
  className="relative mt-5"
  initial={{ opacity: 0, x: 40 }}
  whileInView={{ opacity: 1, x: 0 }}
  viewport={{ once: true, amount: 0.3 }}
  transition={{ duration: 0.7, ease: [0.21, 0.5, 0.3, 1] }}
>
  {/* pb on desktop reserves room for the overlapping image so it isn't clipped */}
  <div className="relative md:pb-24">
    {/* Main image */}
    <img
      src="/Assets/unsplash_HrytTCnKPNI.png"
      alt="Sovereign team"     
      className="h-64 w-full rounded-2xl object-cover md:h-72 md:w-[88%]"
    />

    {/* Overlapping image — desktop only */}
    <img
      src="/Assets/unsplash_HrytTCnKPNI.png"
      alt="Sovereign team detail"
      className="absolute bottom-0 right-0 hidden h-56 w-[72%] rounded-2xl object-cover shadow-2xl ring-[6px] ring-[#0a1230] md:block"
    />
  </div>
</motion.div>
        </div>
      </section>

      {/* Mission / Vision */}
      <section className="bg-ink">
        <div className="container-x py-24">
          <Reveal className="grid overflow-hidden rounded-2xl border border-white/10 md:grid-cols-2">
            <div className="bg-navy-900 p-8">
              <span className="inline-block rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm">
                Our Mission
              </span>
              <h3 className="mt-5 font-display text-xl font-bold">Sovereign's Commitment &amp; Mission</h3>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                At Sovereign Technology and Innovation Limited, our mission is to transform the lives
                of working individuals by harnessing the power of technology to address real-world
                challenges. We are committed to providing innovative solutions that enhance workplace
                well-being and convenience. Our focus on helping salary earners access essential
                resources, like food, reflects our dedication to making a meaningful impact on their
                lives.
              </p>
            </div>
            <div className="bg-navy-800 p-8">
              <span className="inline-block rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm">
                Our Vision
              </span>
              <h3 className="mt-5 font-display text-xl font-bold">Sovereign's Vision for Excellence</h3>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                Our vision at Sovereign Technology and Innovation Limited is to be a pioneering force
                in the field of technology-driven employee benefits, forever changing the landscape of
                workplace well-being. We aspire to be recognized as the go-to provider for convenient,
                innovative solutions that empower individuals and employers alike. With relentless
                dedication to problem-solving and a commitment to excellence, we aim to positively
                influence the working world's future, one innovative solution at a time.
              </p>
            </div>
          </Reveal>

          {/* Stats */}
          <Stagger className="mt-20 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((s) => (
              <StaggerItem key={s.title}>
                <div className="font-display text-5xl font-extrabold"><CountUp value={s.big} /></div>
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
        </div>
      </section>

      <InquiryCTA />
    </>
  )
}
