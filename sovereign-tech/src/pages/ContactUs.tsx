import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Mail, Phone, MapPin, ArrowUpRight, ChevronDown } from 'lucide-react'
import { PlusShape, TriangleShape, RibbonShape, GreenRibbon } from '../components/Decorations'
import { Reveal, Stagger, StaggerItem, motion } from '../components/Motion'

const channels = [
  { Icon: Mail, label: 'Email Us', value: 'cs@sovereigntechltd.com' },
  { Icon: Phone, label: 'Call Us', value: '+2349159855709' },
  { Icon: MapPin, label: 'Location', value: 'G & M Place, Igbo-Efon, Lekki, Lagos, Nigeria.' },
  { Icon: MapPin, label: 'Location 2', value: '1703 Rockhill Rd, #6311, McKinney TX 75069, U.S.A.' },
]

export default function ContactUs() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const submit = () => {
    // Hook this up to your backend / email service. For now we route to Thank You.
    navigate('/thank-you')
  }

  return (
    <>
      <section className="relative overflow-hidden bg-ink">
        <RibbonShape className="absolute left-4 top-6 h-16 w-28" />
        <GreenRibbon className="absolute right-4 top-6 h-14 w-28" />
        <TriangleShape className="absolute right-16 top-40 h-12 w-12 animate-float" />
        <PlusShape className="absolute left-10 top-52 h-7 w-7" />

        <Reveal className="container-x py-14 text-center">
          <p className="section-eyebrow">Home/Contact Us</p>
          <h1 className="mt-2 font-display text-4xl font-extrabold sm:text-5xl">Contact Us</h1>
          <p className="mt-4 text-muted">Have questions, ideas, or projects? Our team is ready to help</p>
        </Reveal>

        <div className="container-x grid gap-10 pb-16 md:grid-cols-2">
          {/* Left: get in touch */}
          <Reveal>
            <h2 className="font-display text-3xl font-bold">Get in touch</h2>
            <p className="mt-3 text-muted">Every great innovation starts with a conversation.</p>
            <Stagger className="mt-8 space-y-4">
              {channels.map(({ Icon, label, value }) => (
                <StaggerItem key={label}>
                <a
                  href="#"
                  className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-5 py-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-white/25"
                >
                  <span className="flex items-center gap-4">
                    <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-white/5">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span>
                      <span className="block font-semibold">{label}</span>
                      <span className="block text-sm text-muted">{value}</span>
                    </span>
                  </span>
                  <ArrowUpRight className="h-5 w-5 text-white/50" />
                </a>
                </StaggerItem>
              ))}
            </Stagger>
          </Reveal>

          {/* Right: form */}
          <motion.div
            className="rounded-2xl border border-white/10 bg-white/[0.03] p-6"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.21, 0.5, 0.3, 1] }}
          >
            <div className="space-y-4">
              <input
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Name"
                className="w-full rounded-xl bg-white/5 px-5 py-4 text-white placeholder-white/50 outline-none ring-brand-orange/50 focus:ring-2"
              />
              <input
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="Email"
                type="email"
                className="w-full rounded-xl bg-white/5 px-5 py-4 text-white placeholder-white/50 outline-none ring-brand-orange/50 focus:ring-2"
              />
              <textarea
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Message"
                rows={6}
                className="w-full resize-none rounded-xl bg-white/5 px-5 py-4 text-white placeholder-white/50 outline-none ring-brand-orange/50 focus:ring-2"
              />
              <button onClick={submit} className="w-full rounded-xl bg-brand-orange py-4 font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-orange-light">
                Send Message
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Map */}
      <section className="relative">
        <div className="relative h-[520px] w-full overflow-hidden">
          <iframe
            title="Sovereign Tech location"
            className="h-full w-full grayscale-0"
            src="https://www.openstreetmap.org/export/embed.html?bbox=3.7%2C7.2%2C4.05%2C7.55&layer=mapnik"
            style={{ border: 0 }}
            loading="lazy"
          />
          <div className="pointer-events-none absolute right-6 top-6">
            <span className="pointer-events-auto inline-flex items-center gap-2 rounded-full bg-gradient-to-b from-brand-blue-light to-brand-blue px-5 py-2.5 text-sm font-semibold shadow-lg">
              Oyo State <ChevronDown className="h-4 w-4" />
            </span>
          </div>
        </div>
      </section>
    </>
  )
}
