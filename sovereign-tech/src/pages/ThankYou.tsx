import { Mail } from 'lucide-react'
import { RibbonShape, GreenRibbon, TriangleShape, PlusShape } from '../components/Decorations'
import { motion } from '../components/Motion'

export default function ThankYou() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-ink via-navy-900 to-ink">
      {/* light streaks */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(80%_60%_at_60%_30%,rgba(44,69,214,0.15),transparent)]" />
      <RibbonShape className="absolute left-6 top-8 h-16 w-28" />
      <GreenRibbon className="absolute right-6 top-8 h-14 w-28" />
      <TriangleShape className="absolute right-20 top-44 h-12 w-12 animate-float" />
      <PlusShape className="absolute left-12 top-52 h-7 w-7" />

      <div className="container-x relative flex flex-col items-center py-28 text-center">
        <motion.div
          className="flex h-44 w-60 items-center justify-center rounded-2xl bg-white shadow-2xl"
          initial={{ opacity: 0, scale: 0.6, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
        >
          <Mail className="h-28 w-28 text-ink" strokeWidth={2.5} />
        </motion.div>
        <motion.h1
          className="mt-10 font-display text-6xl font-extrabold sm:text-7xl"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
        >
          Thank You
        </motion.h1>
        <motion.p
          className="mt-8 max-w-2xl text-lg text-white/80"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          Thank you for contacting{' '}
          <span className="text-brand-orange">Sovereign Tech and Innovations</span>. Our team has
          successfully received your message and will review your request shortly.
        </motion.p>
      </div>
    </section>
  )
}
