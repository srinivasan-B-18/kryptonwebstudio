
'use client'

import { motion } from 'framer-motion'
import {
  FiCheck,
  FiArrowUpRight,
  FiZap,
  FiLayers,
  FiGlobe,
  FiPlus,
} from 'react-icons/fi'

const plans = [
  {
    name: 'STARTER',
    number: '01',
    tagline: 'Start your digital journey.',
    description: 'For individuals and small businesses ready to establish their online presence.',
    price: '4,999',
    popular: false,
    icon: FiGlobe,
    features: [
      'Up to 4 Website Pages',
      'Custom Responsive Design',
      'Modern Web Design',
      'WhatsApp Integration',
      'Contact Form Integration',
      'Basic SEO Setup',
      'Social Media Integration',
    ],
  },
  {
    name: 'BUSINESS',
    number: '02',
    tagline: 'Build. Grow. Stand Out.',
    description: 'For growing businesses that need a powerful and professional digital presence.',
    price: '9,999',
    popular: true,
    icon: FiZap,
    features: [
      'Up to 8 Website Pages',
      'Premium Custom Web Design',
      'Fully Responsive Design',
      'Advanced SEO Setup',
      'WhatsApp Integration',
      'Google Maps Integration',
      'Basic Animations',
      'Social Media Integration',
      '60 Days Support',
    ],
  },
  {
    name: 'PREMIUM',
    number: '03',
    tagline: 'Go beyond ordinary.',
    description: 'For ambitious brands looking for advanced functionality and a unique experience.',
    price: '14,999',
    popular: false,
    icon: FiLayers,
    features: [
      'Up to 12 Website Pages',
      'Exclusive Custom Design',
      'Advanced Animations',
      'Advanced SEO Setup',
      'Performance Optimization',
      'Google Analytics Setup',
      'Third-Party Integrations',
      'Priority Support',
      '90 Days Support',
    ],
  },
]

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
}

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 45,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.75,
      ease: [0.22, 1, 0.36, 1],
    },
  },
}

const Pricing = () => {
  const whatsappNumber = '918838694221'

  const getWhatsAppLink = (plan) => {
    const message = `Hi Krypton! I'm interested in the ${plan} website development package. Please share more details.`

    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`
  }

  return (
    <section className="relative isolate overflow-hidden bg-[#0c0d0c] px-5 py-24 text-white sm:px-8 lg:px-12 lg:py-32">

      {/* Background */}

      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-52 top-20 h-[450px] w-[450px] rounded-full bg-lime-400/[0.06] blur-[130px]" />
        <div className="absolute -right-52 bottom-0 h-[450px] w-[450px] rounded-full bg-lime-400/[0.04] blur-[130px]" />

        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
            backgroundSize: '65px 65px',
          }}
        />
      </div>

      <div className="mx-auto max-w-7xl">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mb-16 grid gap-8 lg:grid-cols-[1fr_350px] lg:items-end"
        >

          <div>
            <div className="mb-7 flex items-center gap-3">
              <span className="h-px w-10 bg-lime-400" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.35em] text-lime-400">
                Investment & Pricing
              </span>
            </div>

            <h2 className="text-5xl font-bold uppercase leading-[0.95] tracking-[-0.055em] sm:text-6xl md:text-7xl lg:text-[88px]">
              Your Vision.
              <br />
              <span className="text-white/30">Our Expertise.</span>
              <br />
              <span className="text-lime-400">One Goal.</span>
            </h2>
          </div>

          <div className="lg:pb-2">
            <p className="mb-6 max-w-sm text-sm leading-7 text-white/45">
              Great websites are an investment in your brand.
              Choose a package that fits your ambition and let's
              create something worth remembering.
            </p>

            <div className="flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-lime-400 shadow-[0_0_12px_#a3e635]" />
              <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-white/50">
                Transparent Pricing · No Hidden Costs
              </span>
            </div>
          </div>

        </motion.div>

        {/* Pricing Cards */}

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid gap-4 lg:grid-cols-3"
        >

          {plans.map((plan) => {
            const Icon = plan.icon

            return (
              <motion.div
                key={plan.name}
                variants={cardVariants}
                whileHover={{
                  y: -8,
                  transition: {
                    duration: 0.3,
                    ease: 'easeOut',
                  },
                }}
                className={`group relative flex flex-col overflow-hidden border p-7 transition-colors duration-500 sm:p-8 ${
                  plan.popular
                    ? 'border-lime-400/50 bg-[#a3e635]'
                    : 'border-white/[0.09] bg-[#141614] hover:border-lime-400/40'
                }`}
              >

                {/* Card Glow */}

                {plan.popular && (
                  <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-white/20 blur-[70px]" />
                )}

                {/* Top */}

                <div className="relative mb-10 flex items-center justify-between">

                  <span className={`text-[11px] font-bold tracking-[0.3em] ${
                    plan.popular ? 'text-black/50' : 'text-lime-400'
                  }`}>
                    PACKAGE / {plan.number}
                  </span>

                  <div className={`flex h-11 w-11 items-center justify-center border ${
                    plan.popular
                      ? 'border-black/15 bg-black/5 text-black'
                      : 'border-white/10 bg-white/[0.03] text-lime-400'
                  }`}>
                    <Icon size={19} />
                  </div>

                </div>

                {/* Name */}

                <div className="relative mb-7">

                  <h3 className="text-3xl font-bold tracking-tight sm:text-4xl">
                    {plan.name}
                  </h3>

                  <p className={`mt-3 text-sm font-medium ${
                    plan.popular ? 'text-black/60' : 'text-lime-400'
                  }`}>
                    {plan.tagline}
                  </p>

                  <p className={`mt-4 max-w-sm text-[13px] leading-6 ${
                    plan.popular ? 'text-black/55' : 'text-white/40'
                  }`}>
                    {plan.description}
                  </p>

                </div>

                {/* Price */}

                <div className={`relative mb-8 border-y py-7 ${
                  plan.popular ? 'border-black/15' : 'border-white/10'
                }`}>

                  <div className="flex items-start gap-1">

                    <span className="mt-2 text-xl font-semibold">₹</span>

                    <span className="text-5xl font-bold tracking-[-0.06em] sm:text-6xl">
                      {plan.price}
                    </span>

                  </div>

                  <p className={`mt-3 text-[10px] font-semibold uppercase tracking-[0.2em] ${
                    plan.popular ? 'text-black/45' : 'text-white/35'
                  }`}>
                    One-time development fee
                  </p>

                </div>

                {/* Features */}

                <div className="relative mb-10 flex-1">

                  <p className={`mb-6 text-[10px] font-bold uppercase tracking-[0.2em] ${
                    plan.popular ? 'text-black/45' : 'text-white/35'
                  }`}>
                    What's included
                  </p>

                  <ul className="space-y-4">

                    {plan.features.map((feature, index) => (
                      <motion.li
                        key={feature}
                        initial={{ opacity: 0, x: -8 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 0.4,
                          delay: index * 0.045,
                        }}
                        className="flex items-start gap-3 text-[13px]"
                      >

                        <span className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center ${
                          plan.popular
                            ? 'text-black'
                            : 'text-lime-400'
                        }`}>
                          <FiCheck size={15} strokeWidth={2.5} />
                        </span>

                        <span className={
                          plan.popular ? 'text-black/75' : 'text-white/70'
                        }>
                          {feature}
                        </span>

                      </motion.li>
                    ))}

                  </ul>

                </div>

                {/* CTA */}

                <motion.a
                  href={getWhatsAppLink(plan.name)}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileTap={{ scale: 0.97 }}
                  className={`relative flex min-h-[55px] items-center justify-between px-5 text-[11px] font-bold uppercase tracking-[0.15em] transition-all duration-300 ${
                    plan.popular
                      ? 'bg-[#0c0d0c] text-white hover:bg-[#252725]'
                      : 'bg-lime-400 text-black hover:bg-lime-300'
                  }`}
                >

                  <span>Choose This Plan</span>

                  <FiArrowUpRight
                    size={19}
                    className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />

                </motion.a>

                {plan.popular && (
                  <div className="absolute right-0 top-0 bg-black px-4 py-2 text-[9px] font-bold uppercase tracking-[0.15em] text-lime-400">
                    Most Popular
                  </div>
                )}

              </motion.div>
            )
          })}

        </motion.div>

        {/* Custom Project */}

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-8 flex flex-col justify-between gap-6 border border-white/[0.09] bg-[#141614] p-7 sm:flex-row sm:items-center sm:p-9"
        >

          <div className="flex items-start gap-4">

            <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-lime-400/20 bg-lime-400/10 text-lime-400">
              <FiPlus size={21} />
            </div>

            <div>
              <h3 className="text-lg font-bold">
                Have a custom project in mind?
              </h3>

              <p className="mt-2 text-xs leading-6 text-white/40">
                Need an advanced website or a completely different solution?
                Let's discuss your requirements.
              </p>
            </div>

          </div>

          <motion.a
            href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
              "Hi Krypton! I would like to discuss a custom website project."
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            whileTap={{ scale: 0.96 }}
            className="group flex shrink-0 items-center justify-center gap-4 bg-white px-6 py-4 text-[10px] font-bold uppercase tracking-[0.15em] text-black transition-colors hover:bg-lime-400"
          >
            Let's Talk

            <FiArrowUpRight
              size={17}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />

          </motion.a>

        </motion.div>

        {/* Bottom Note */}

        <div className="mt-8 flex flex-col gap-3 text-[10px] uppercase tracking-[0.15em] text-white/25 sm:flex-row sm:items-center sm:justify-between">
          <span>Crafted for brands that think bigger.</span>
          <span>KRYPTON DIGITAL STUDIO © 2026</span>
        </div>

      </div>

    </section>
  )
}

export default Pricing
