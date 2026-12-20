import { Link } from 'react-router-dom'
import { Award, Heart, Target, Users } from 'lucide-react'
import { useSEO } from '../hooks/useSEO'
import { site } from '../data/site'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import CtaBand from '../components/CtaBand'

const values = [
  { icon: Target, title: 'Precision', text: 'Accurate weighing is the job. We choose equipment and set it up to be right.' },
  { icon: Award, title: 'Compliance', text: 'Government approved and ISO 9001:2015 certified. Trade weighing follows the rules.' },
  { icon: Users, title: 'Partnership', text: 'We work with shops, factories and labs as a partner, not a one-time seller.' },
  { icon: Heart, title: 'Service', text: 'Support after the sale is part of the product. Installation, calibration and warranty.' },
]

export default function About() {
  useSEO('About', 'About Wellworth Electronics and OPAL Scales: 31 years in service, ISO 9001:2015 certified, serving Salem and beyond.')

  return (
    <>
      <section className="on-dark relative overflow-hidden bg-royal-800 text-white">
        <div className="container-x py-14 md:py-20">
          <p className="eyebrow mb-3 text-opal-yellow">About us</p>
          <h1 className="text-4xl font-extrabold leading-tight md:text-5xl">{site.business}</h1>
          <p className="mt-5 max-w-2xl text-lg text-white/85">
            OPAL Scales is the weighing brand of Wellworth Electronics. For 31 years we have supplied and supported scales for shops, industry, logistics and laboratories.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-x grid gap-10 lg:grid-cols-2">
          <Reveal>
            <SectionHeading eyebrow="Our legacy" title="Thirty-one years of weighing work" />
          </Reveal>
          <Reveal delay={0.05} className="space-y-4 text-opal-ink/90 leading-relaxed">
            <p>
              Wellworth Electronics has grown with the businesses it serves. Our roots are in Salem, Tamil Nadu, where we run our office at Opal Towers on Fort Main Road.
            </p>
            <p>
              We sell a focused range of scales and weighing systems, along with currency counting, billing and sealing machines, and we support every product after it leaves the counter.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-x grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          <Reveal className="card p-7 lg:col-span-1">
            <p className="font-display text-5xl font-extrabold text-royal-800">ISO</p>
            <p className="font-display text-2xl font-bold text-royal-800">9001:2015</p>
            <p className="mt-3 text-sm text-opal-muted">ISO 9001:2015 certified company.</p>
          </Reveal>
          <Reveal delay={0.05} className="card p-7 lg:col-span-1">
            <p className="font-display text-5xl font-extrabold text-royal-800">Govt.</p>
            <p className="font-display text-2xl font-bold text-royal-800">Approved</p>
            <p className="mt-3 text-sm text-opal-muted">Approved under Legal Metrology.</p>
          </Reveal>
          <Reveal delay={0.1} className="card p-7 lg:col-span-1">
            <p className="font-display text-5xl font-extrabold text-royal-800">31</p>
            <p className="font-display text-2xl font-bold text-royal-800">Years in service</p>
            <p className="mt-3 text-sm text-opal-muted">Serving customers from Salem.</p>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <Reveal>
            <SectionHeading eyebrow="Values" title="What we stand for" />
          </Reveal>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => {
              const Icon = v.icon
              return (
                <Reveal key={v.title} delay={i * 0.04} className="card p-6">
                  <Icon className="text-royal-800" size={28} aria-hidden="true" />
                  <h3 className="mt-4 text-lg font-bold">{v.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-opal-muted">{v.text}</p>
                </Reveal>
              )
            })}
          </div>
          <p className="mt-10 text-sm text-opal-muted">
            Want to see what we sell? <Link to="/products" className="font-semibold text-royal-800 underline-offset-4 hover:underline">Browse the product range</Link>.
          </p>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
