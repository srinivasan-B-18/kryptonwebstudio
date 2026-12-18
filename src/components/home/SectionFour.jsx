'use client';
import { image } from '@/assets/assets'
import { motion } from 'framer-motion';
import Image from 'next/image'
import React from 'react'
import {
  FaLightbulb,
  FaSitemap,
  FaPalette,
  FaCode,
  FaMagnifyingGlass,
  FaRocket
} from 'react-icons/fa6'

const steps = [
  {
    number: '01',
    title: 'Discovery & Planning',
    description: 'We understand your business, goals, target audience and vision to create a clear project roadmap.',
    icon: <FaLightbulb />,
    side: 'left'
  },
  {
    number: '02',
    title: 'Strategy & Structure',
    description: 'We plan the website layout, content structure and user journey for a smooth experience.',
    icon: <FaSitemap />,
    side: 'right'
  },
  {
    number: '03',
    title: 'Creative Design',
    description: 'We transform your ideas into beautiful interfaces with modern layouts and thoughtful details.',
    icon: <FaPalette />,
    side: 'left'
  },
  {
    number: '04',
    title: 'Development',
    description: 'We bring the design to life using modern technologies, clean code and responsive layouts.',
    icon: <FaCode />,
    side: 'right'
  },
  {
    number: '05',
    title: 'Testing & Refinement',
    description: 'We test every feature, improve performance and make sure everything works perfectly.',
    icon: <FaMagnifyingGlass />,
    side: 'left'
  },
  {
    number: '06',
    title: 'Launch & Support',
    description: 'We deploy your website and help you take your digital presence live.',
    icon: <FaRocket />,
    side: 'right'
  }
];

  const cardVariant = {
    initial: {
      y: 60,
      opacity: 0,
    },
    visible: {
      y: 0,
      opacity: 1,
    },
  }

  const cardTran = {
    duration: 1,
    ease: 'easeInOut'
  }

const SectionFour = () => {
  return (
    <section className="relative w-full min-h-screen px-6 md:px-20 py-24 bg-[#080B12] text-white overflow-hidden">
      {/* Heading */}
      <div className="flex flex-col justify-center items-center gap-6 tracking-widest text-center">
        <div className="flex flex-col items-center">
          <h1 className="text-5xl md:text-6xl font-heading">
            Our Process .
          </h1>
          <Image
            src={image.shape4}
            width={200}
            height={60}
            alt="Decorative shape"
          />
        </div>

        <p className="text-2xl md:text-4xl uppercase font-semibold">
          From <span className="text-lime-500">First</span> Idea To{' '}
          <span className="text-lime-500">Final</span> Launch.
        </p>

        <p className="text-sm md:text-lg max-w-2xl text-gray-400">
          A simple, thoughtful process designed to turn your vision
          into a powerful digital experience.
        </p>
      </div>

      {/* Timeline */}
      <div className="relative max-w-5xl mx-auto mt-24">

        {/* Center Line */}
        <div className="absolute left-5 md:left-1/2 top-0 h-full w-[2px] bg-gray-700 md:-translate-x-1/2">
          <div className="h-full w-full bg-lime-500/40"></div>
        </div>

        <div className="flex flex-col gap-16">
          {steps.map((step, index) => (
            <div
              key={step.number}
              className={`relative flex items-center w-full ${
                index % 2 === 0
                  ? 'md:justify-start'
                  : 'md:justify-end'
              }`}
            >

              {/* Number Circle */}
              <div className="absolute left-5 md:left-1/2 -translate-x-1/2 z-10 w-11 h-11 rounded-full border-2 border-lime-500 bg-[#080B12] text-lime-500 flex items-center justify-center font-bold text-sm shadow-[0_0_20px_rgba(132,204,22,0.2)]">
                {step.number}
              </div>

              {/* Content Card */}
              <motion.div
                variants={cardVariant}
                initial='initial'
                whileInView='visible'
                transition={cardTran}
                viewport={{ once: true, amount: 0.3 }}
                className={`ml-16 md:ml-0 w-[calc(100%-4rem)] md:w-[43%] p-7 md:p-9 rounded-xl border border-white/10 bg-white/[0.03] hover:border-lime-500/60 hover:bg-lime-500/[0.04] transition-all duration-500 group ${
                  index % 2 === 0
                    ? 'md:mr-auto md:text-right'
                    : 'md:ml-auto md:text-left'
                }`}
              >

                <div className={`flex items-center gap-4 mb-5 ${
                  index % 2 === 0 ? 'md:flex-row-reverse' : ''
                }`}>
                  <div className="w-12 h-12 rounded-lg bg-lime-500/10 text-lime-500 flex items-center justify-center text-xl group-hover:bg-lime-500 group-hover:text-black transition-all">
                    {step.icon}
                  </div>

                  <span className="text-lime-500 text-xs tracking-[0.3em] font-bold">
                    STEP {step.number}
                  </span>
                </div>

                <h2 className="uppercase tracking-widest text-xl md:text-2xl font-semibold mb-4 group-hover:text-lime-400 transition-colors">
                  {step.title}
                </h2>

                <p className="text-sm leading-7 text-gray-400">
                  {step.description}
                </p>

              </motion.div>
            </div>
          ))}
        </div>
      </div>

    </section>
  )
}

export default SectionFour
