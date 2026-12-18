
'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import {
  FaArrowUpRightFromSquare,
  FaArrowDown,
  FaCode,
  FaLayerGroup,
  FaGlobe,
} from 'react-icons/fa6'

const services = [
  'Website Development',
  'Creative Web Design',
  'E-commerce Solutions',
]

const Banner = () => {
  return (
    <section
      id="home"
      className="relative flex min-h-screen w-full flex-col overflow-hidden bg-[#080908] text-white"
    >
      {/* Background Video */}
      <video
        src="/vdo.mp4"
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        className="absolute inset-0 h-full w-full object-cover opacity-40"
      />

      {/* Background Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#080908] via-[#080908]/90 to-[#080908]/50" />

      <div className="absolute inset-0 bg-gradient-to-t from-[#080908] via-transparent to-[#080908]/70" />

      {/* Grid Background */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)',
          backgroundSize: '70px 70px',
        }}
      />

      {/* Lime Glow */}
      <div className="pointer-events-none absolute -right-40 top-1/4 h-[300px] w-[300px] rounded-full bg-lime-500/10 blur-[120px] sm:h-[450px] sm:w-[450px]" />

      {/* Main Container */}
      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-[1600px] flex-col justify-between px-5 pb-6 pt-28 sm:px-8 sm:pb-8 sm:pt-32 md:px-12 lg:px-16 xl:px-20">

        {/* Top Information */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex items-center justify-between gap-4"
        >
          <div className="flex min-w-0 items-center gap-3">
            <span className="h-[2px] w-7 shrink-0 bg-lime-500 sm:w-10" />

            <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-white/60 sm:text-[10px] sm:tracking-[0.3em]">
              Welcome To Krypton Digital Studio
            </p>
          </div>

          <p className="hidden shrink-0 text-[10px] uppercase tracking-[0.2em] text-white/40 md:block">
            Chennai, Tamil Nadu
          </p>
        </motion.div>

        {/* Hero Content */}
        <div className="grid flex-1 grid-cols-1 items-center gap-10 py-14 sm:gap-12 sm:py-16 lg:grid-cols-12 lg:gap-10 lg:py-12">

          {/* Left Content */}
          <div className="min-w-0 lg:col-span-8 xl:col-span-9">

            {/* Introduction */}
            <motion.p
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="mb-5 text-sm font-medium tracking-wide text-white/50 sm:mb-7 sm:text-base"
            >
              Hello, I'm Srinivasan.
              <span className="ml-2 text-lime-500">✳</span>
            </motion.p>

            {/* Main Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 45 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 1,
                delay: 0.15,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="font-heading text-[clamp(2.7rem,7.5vw,7.5rem)] font-bold uppercase leading-[0.98] tracking-[-0.065em] sm:leading-[0.92] lg:leading-[0.88]"
            >
              Your Business.
              <br />

              Our Digital
              <br />

              <span className="text-lime-500">
                Expertise
              </span>

              <span className="text-lime-500">.</span>
            </motion.h1>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.35 }}
              className="mt-5 max-w-xl text-xl font-semibold leading-tight tracking-tight text-white sm:text-2xl md:text-3xl lg:text-4xl"
            >
              Let's create something
              <span className="text-lime-500"> extraordinary.</span>
            </motion.p>

            {/* Description and Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="mt-8 flex flex-col gap-7 sm:mt-10 lg:flex-row lg:items-center lg:justify-between"
            >
              <p className="max-w-[430px] text-sm leading-7 text-white/55 sm:text-base sm:leading-8">
                We bring your ideas to life through powerful websites
                that make your brand stand out and leave a lasting
                impression.
              </p>

              <div className="flex flex-wrap items-center gap-4 sm:gap-5">

                <Link
                  href="#projects"
                  className="group flex min-h-[52px] items-center justify-between gap-8 border border-lime-500 bg-lime-500 px-5 py-4 text-[10px] font-bold uppercase tracking-wider text-black transition-all duration-300 hover:bg-transparent hover:text-lime-500 sm:px-7 sm:text-[11px]"
                >
                  Explore Work

                  <FaArrowUpRightFromSquare
                    className="text-base transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </Link>

                <Link
                  href="#contactUs"
                  className="group flex min-h-[52px] items-center gap-3 px-2 py-3 text-[10px] font-bold uppercase tracking-wider text-white/75 transition-colors hover:text-lime-500 sm:text-[11px]"
                >
                  Let's Talk

                  <FaArrowUpRightFromSquare
                    className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </Link>

              </div>
            </motion.div>
          </div>

          {/* Right Information Panel */}
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="w-full lg:col-span-4 xl:col-span-3"
          >
            <div className="border border-white/10 bg-black/40 p-5 backdrop-blur-xl sm:p-7">

              {/* Panel Heading */}
              <div className="mb-7 flex items-center justify-between sm:mb-10">
                <span className="text-[10px] uppercase tracking-[0.25em] text-white/40">
                  Capabilities
                </span>

                <span className="h-2 w-2 rounded-full bg-lime-500 shadow-[0_0_12px_#84cc16]" />
              </div>

              {/* Services */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-3 lg:grid-cols-1 lg:gap-7">
                {services.map((service, index) => (
                  <div
                    key={service}
                    className="group flex items-start gap-4"
                  >
                    <span className="pt-1 text-[10px] text-lime-500">
                      0{index + 1}
                    </span>

                    <p className="text-xs font-medium text-white/65 transition-colors group-hover:text-lime-400 sm:text-sm">
                      {service}
                    </p>
                  </div>
                ))}
              </div>

              {/* Approach */}
              <div className="mt-8 border-t border-white/10 pt-5 sm:mt-12 sm:pt-6">
                <p className="mb-3 text-[10px] uppercase tracking-[0.2em] text-white/35">
                  Our Approach
                </p>

                <p className="text-sm leading-7 text-white/65">
                  Understanding Your Business.
                  <span className="text-lime-500">
                    {' '}Designing Your Future.
                  </span>
                </p>
              </div>

            </div>

            {/* Panel Footer */}
            <div className="mt-4 flex items-center justify-between px-1">
              <span className="text-[9px] uppercase tracking-[0.2em] text-white/30">
                KRYPTON / DIGITAL
              </span>

              <span className="text-[9px] text-lime-500">
                EST. 2026
              </span>
            </div>
          </motion.div>
        </div>

        {/* Bottom Information */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.9 }}
          className="grid grid-cols-1 gap-5 border-t border-white/10 py-6 sm:grid-cols-3 sm:items-center sm:py-7"
        >

          {/* Availability */}
          <div className="flex items-center gap-3">
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="absolute h-full w-full animate-ping rounded-full bg-lime-400 opacity-60" />

              <span className="relative h-2 w-2 rounded-full bg-lime-500" />
            </span>

            <p className="text-[9px] font-semibold uppercase tracking-[0.15em] text-white/55 sm:tracking-[0.2em]">
              Available for new projects
            </p>
          </div>

          {/* Icons */}
          <div className="hidden items-center justify-center gap-7 text-white/35 sm:flex">
            <FaCode size={16} />
            <FaLayerGroup size={16} />
            <FaGlobe size={16} />
          </div>

          {/* Discover More */}
          <Link
            href="#about"
            className="group flex items-center gap-3 text-[9px] font-semibold uppercase tracking-[0.2em] text-white/45 transition-colors hover:text-lime-500 sm:justify-end"
          >
            Discover More

            <FaArrowDown
              size={13}
              className="transition-transform group-hover:translate-y-1"
            />
          </Link>

        </motion.div>
      </div>
    </section>
  )
}

export default Banner
