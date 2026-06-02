import { Link } from 'react-router-dom'
import { Search, Lightbulb, Settings, BarChart3, Target } from 'lucide-react'
import { PlusShape, TriangleShape } from '../components/Decorations'
import InquiryCTA from '../components/InquiryCTA'
import { Reveal, motion } from '../components/Motion'

/* Re-usable "Problem Solving" diagram panel that appears beside each service */
function ProblemSolvingPanel() {
  const steps = [
    { Icon: Search, t: 'Identify', d: 'We assess your unique challenges and goals.' },
    { Icon: Lightbulb, t: 'Develop', d: 'We create customized solutions and strategies.' },
    { Icon: Settings, t: 'Implement', d: 'We put solutions into action with effective change management.' },
    { Icon: BarChart3, t: 'Monitor', d: 'We track progress and measure results.' },
    { Icon: Target, t: 'Adjust', d: 'We refine strategies to drive continuous growth.' },
  ]
  return (
    <div className="rounded-xl bg-white p-5 text-ink shadow-2xl">
      <p className="text-[10px] font-bold tracking-widest text-brand-orange">WHAT WE DO</p>
      <h4 className="mt-1 font-display text-xl font-extrabold">Problem Solving</h4>
      <p className="mt-1 text-xs text-slate-500">
        Partner with our experts to create a workplace that thrives.
      </p>
      <div className="mt-5 flex items-start justify-between gap-1">
        {steps.map(({ Icon, t, d }, i) => (
          <div key={t} className="flex w-1/5 flex-col items-center text-center">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100">
              <Icon className="h-4 w-4 text-brand-blue" />
            </span>
            <span className="mt-2 text-[10px] font-bold">{t}</span>
            <span className="mt-1 text-[8px] leading-tight text-slate-500">{d}</span>
            {i < steps.length - 1 && (
              <span className="hidden text-slate-300" aria-hidden>
                →
              </span>
            )}
          </div>
        ))}
        <div className="flex w-1/5 flex-col items-center text-center">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-blue/10">
            <Target className="h-4 w-4 text-brand-blue" />
          </span>
          <span className="mt-2 text-[10px] font-bold text-brand-blue">Better Workplace.</span>
          <span className="text-[10px] font-bold text-brand-blue">Stronger Results.</span>
        </div>
      </div>
      <div className="mt-5 rounded-lg bg-slate-50 p-3 text-center text-[10px] text-slate-500">
        🇳🇬 Proudly empowering organizations across Nigeria with tailored solutions for lasting
        impact.
      </div>
    </div>
  )
}

type Service = {
  tag: string
  title: string
  body: string
  reverse?: boolean
}

const services: Service[] = [
  {
    tag: 'Problem Identification',
    title: 'Custom Problem Solving solution.',
    body: "Partner with our experts to create a workplace that thrives. We collaborate closely with you to understand your organization's unique challenges and goals, developing customized solutions that drive innovative strategies, measurable results, enhanced employee engagement, improved productivity, and better work-life balance. Together, we'll identify key areas for improvement, develop targeted solutions, implement effective change management, monitor progress, and adjust strategies to foster a culture of continuous learning and growth. Our team of seasoned professionals brings deep knowledge of workplace well-being, proven expertise in organizational development, and a passion for driving positive change. Discover the power of tailored solutions, crafted to address your organization's distinct needs. Let's work together to create a workplace that inspires, motivates, and drives success.",
  },
  {
    tag: 'Consultation',
    title: 'Employee Benefit Consultation',
    reverse: true,
    body: "Our experts will guide you in integrating innovative technology solutions that elevate employee satisfaction and streamline benefits administration. By leveraging cutting-edge tools, you'll boost engagement, enhance overall well-being, and drive business performance. Through our expert solutions, you'll be able to identify and address benefits gaps, make data-driven decisions with AI-driven insights, and implement user-friendly platforms for effortless benefits management. Partner with us to create a future-ready workforce that thrives on care, support, and optimized benefits.",
  },
  {
    tag: 'Work-place Wellbeing',
    title: 'Workplace Well Solution',
    body: "Our innovative solutions empower you to create a thriving work environment that fosters engagement, motivation, and exceptional performance. By investing in your people, you'll reap the rewards of a happy, healthy, and high-performing workforce. This, in turn, drives business success, enhances your reputation, and attracts top talent. Our expert guidance helps you navigate the complexities of modern workplace dynamics, ensuring your organization remains competitive and forward-thinking. By partnering with us, you'll experience a transformative impact on your workplace culture. Our cutting-edge solutions and expert knowledge will help you develop a strategic well-being plan, implement effective engagement strategies, and foster a culture of continuous learning. This leads to increased productivity, improved collaboration, and elevated leadership and talent development.",
  },
  {
    tag: 'Partnership',
    title: 'Strategic Partnership And Integration',
    reverse: true,
    body: "Our experts will guide you in integrating innovative technology solutions that elevate employee satisfaction and streamline benefits administration. By leveraging cutting-edge tools, you'll boost engagement, enhance overall well-being, and drive business performance. Through our expert solutions, you'll be able to identify and address benefits gaps, make data-driven decisions with AI-driven insights, and implement user-friendly platforms for effortless benefits management. Partner with us to create a future-ready workforce that thrives on care, support, and optimized benefits.",
  },
]

function ServiceBlock({ tag, title, body, reverse }: Service) {
  const text = (
    <div className="flex-1">
      <span className="inline-block rounded-full border border-white/15 bg-gradient-to-r from-white/15 to-transparent px-4 py-1.5 text-sm">
        {tag}
      </span>
      <h3 className="mt-5 font-display text-2xl font-bold">{title}</h3>
      <p className="mt-4 text-sm leading-relaxed text-muted">{body}</p>
      <Link to="/contact" className="btn-orange mt-6">
        Contact Us
      </Link>
    </div>
  )
  const panel = (
    <div className="flex-1">
      <ProblemSolvingPanel />
    </div>
  )
  return (
    <motion.div
      className="rounded-2xl border border-white/10 bg-card-glow p-7 md:p-10"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: [0.21, 0.5, 0.3, 1] }}
    >
      <div className={`flex flex-col gap-8 md:flex-row md:items-center ${reverse ? 'md:flex-row-reverse' : ''}`}>
        {text}
        {panel}
      </div>
    </motion.div>
  )
}

export default function WhatWeDo() {
  return (
    <>
      <section className="relative overflow-hidden bg-hero-radial">
        <TriangleShape className="absolute right-12 top-28 h-14 w-14 animate-float" />
        <PlusShape className="absolute left-8 top-44 h-8 w-8" />
        <Reveal className="container-x py-14 text-center">
          <p className="section-eyebrow">Home/Services</p>
          <h1 className="mt-2 font-display text-4xl font-extrabold sm:text-5xl">What We Do</h1>
          <p className="mx-auto mt-5 max-w-2xl text-muted">
            Our experts will guide you in integrating innovative technology solutions that elevate
            employee satisfaction and streamline benefits administration. By leveraging cutting-edge
            tools, you'll boost engagemen
          </p>
          <Link to="/contact" className="btn-orange mt-7">
            Discuss Your Project With Us
          </Link>
        </Reveal>
      </section>

      <section className="bg-hero-radial">
        <div className="container-x space-y-8 pb-24">
          {services.map((s) => (
            <ServiceBlock key={s.title} {...s} />
          ))}
        </div>
      </section>

      <InquiryCTA />
    </>
  )
}
