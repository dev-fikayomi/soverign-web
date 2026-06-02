import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

export default function InquiryCTA() {
  return (
    <section className="relative overflow-hidden">
      <div className="container-x py-20 text-center">
        <h2 className="font-display text-4xl font-extrabold sm:text-5xl">Have An Inquiry?</h2>
        <p className="mx-auto mt-5 max-w-xl text-muted">
          Send us a message if You don't want to book a meeting at this time, and we'll get back to
          you within 24 hours.
        </p>
        <Link to="/contact" className="btn-orange mt-8">
          Send a Message <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  )
}
