
'use client'

import Image from 'next/image'
import Link from 'next/link'
import { image } from '@/assets/assets'
import { motion } from 'framer-motion'

const Banner = () => {
    const text = "I'm Srinivasan"

    const headingVariants = {
        hidden: {},
        visible: {
        transition: {
            staggerChildren: 0.065,
            delayChildren: 0.3,
        },
        },
    }

    const letterVariants = {
        hidden: {
        opacity: 0,
        y: 45,
        filter: 'blur(10px)',
        },
        visible: {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        transition: {
            duration: 0.7,
            ease: 'easeOut',
        },
        },
    }

    const fadeUp = {
        hidden: { opacity: 0, y: 30 },
        visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.8, ease: 'easeOut' },
        },
    }

  return (
    <section
      id="home"
      className="relative min-h-screen w-full overflow-hidden bg-black"
    >

      {/* Background */}
        <Image
            src={image.home_banner}
            alt="Krypton banner"
            fill
            priority
            sizes="100vw"
            className="object-cover"
        />

        <div className="absolute inset-0 bg-black/50" />

        <div className="relative z-10 mx-auto grid min-h-screen max-w-[1600px] grid-cols-1 items-center gap-12 px-6 pb-16 pt-32 text-white sm:px-10 md:px-14 lg:grid-cols-9 lg:gap-6 lg:px-20 lg:pb-10 lg:pt-28">

            {/* LEFT CONTENT */}
            <div className="relative flex flex-col gap-5 lg:col-span-5">

            {/* Decorative Shape */}
            <motion.div
                initial={{ opacity: 0, x: -80, rotate: -30 }}
                animate={{ opacity: 1, x: 0, rotate: 0 }}
                transition={{ duration: 1.2, ease: 'easeOut' }}
                className="absolute -left-10 top-10 -z-10 w-16 sm:w-24 lg:-left-20 lg:w-[120px]"
            >
                <Image src={image.shape2} alt="" />
            </motion.div>

            {/* Rotating Shape */}
            <motion.div
                animate={{ rotate: 360 }}
                transition={{
                duration: 70,
                repeat: Infinity,
                ease: 'linear',
                }}
                className="pointer-events-none absolute bottom-20 right-5 -z-10 w-6 sm:right-20 lg:right-40"
            >
                <Image src={image.shape3} alt="" />
            </motion.div>

            {/* Floating Shape */}
            <motion.div
                animate={{
                y: [0, -18, 0],
                rotate: [0, 15, 0],
                }}
                transition={{
                duration: 6,
                repeat: Infinity,
                ease: 'easeInOut',
                }}
                className="pointer-events-none absolute left-24 top-20 -z-10 w-6"
            >
                <Image src={image.shape3} alt="" />
            </motion.div>

            {/* Welcome Text */}
            <motion.p
                initial={{ opacity: 0, x: -35 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, ease: 'easeOut' }}
                className="text-sm font-bold uppercase tracking-[0.3em] text-lime-500"
            >
                Welcome To Krypton Digital Studio
            </motion.p>

            {/* Main Heading */}
            <motion.h1
                variants={headingVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="font-heading text-5xl uppercase leading-tight sm:text-6xl md:text-7xl xl:text-8xl"
            >
                {text.split('').map((char, index) => (
                <motion.span
                    key={index}
                    variants={letterVariants}
                    className="inline-block"
                    style={{
                    color: char === "'" ? '#84cc16' : 'inherit',
                    }}
                >
                    {char === ' ' ? '\u00A0' : char}
                </motion.span>
                ))}
            </motion.h1>

            <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
            >
                <h2 className="w-fit rounded-full border border-lime-500/40 bg-lime-500/5 px-5 py-2 text-xs font-semibold uppercase tracking-widest text-lime-400 sm:text-sm">
                FreeLancer Web Developer
                </h2>
            </motion.div>

            <motion.p
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="text-2xl font-semibold leading-snug sm:text-3xl md:text-4xl"
            >
                I Build Digital Experiences
                <br className="hidden sm:block" />
                <span className="text-lime-500">
                {' '}That Move Your Business Forward.
                </span>
            </motion.p>

            <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="text-base font-medium text-gray-300 sm:text-lg"
            >
                Let&apos;s create something amazing together.
            </motion.p>

            <motion.div
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="mt-4 flex flex-wrap gap-4"
            >
                <motion.div whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.96 }}>
                <Link
                    href="#contactUs"
                    className="block rounded-full border border-dashed border-white px-6 py-3 text-sm font-semibold transition-all duration-300 hover:bg-white hover:text-black sm:text-base"
                >
                    Get In Touch ↗
                </Link>
                </motion.div>

                <motion.div whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.96 }}>
                <Link
                    href="#projects"
                    className="block rounded-full border-2 border-lime-500 bg-lime-500 px-6 py-3 text-sm font-semibold text-black transition-all duration-300 hover:bg-transparent hover:text-white sm:text-base"
                >
                    View My Work ↗
                </Link>
                </motion.div>
            </motion.div>

            </div>

            <div className="relative mx-auto w-full max-w-[380px] lg:col-span-4 lg:max-w-none">

            <motion.div
                animate={{ rotate: 360 }}
                transition={{
                duration: 35,
                repeat: Infinity,
                ease: 'linear',
                }}
                className="pointer-events-none absolute left-20 bottom-10 z-0 w-24 sm:w-36 lg:right-0 lg:w-[200px]"
            >
                <Image src={image.shape2} alt="" className='opacity-60'/>
            </motion.div>

            <motion.div
                initial={{
                opacity: 0,
                x: 100,
                scale: 0.85,
                filter: 'blur(12px)',
                }}
                whileInView={{
                opacity: 1,
                x: 0,
                scale: 1,
                filter: 'blur(0px)',
                }}
                viewport={{ once: true }}
                transition={{
                duration: 1.3,
                delay: 0.2,
                ease: [0.22, 1, 0.36, 1],
                }}
                className="relative z-10"
            >
                <Image
                src='/banner.png'
                alt="Srinivasan - Web Developer"
                width={400}
                height={400}
                className="relative mx-auto w-full max-w-[350px] object-cover lg:max-w-full"
                />
            </motion.div>

            </div>

        </div>
    </section>
  )
}

export default Banner
