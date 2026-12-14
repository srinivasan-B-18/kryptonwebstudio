
'use client'

import { image } from '@/assets/assets'
import Image from 'next/image'
import React, { useState } from 'react'
import { motion } from 'framer-motion'

const SectionOne = () => {

    const [activeCard, setActiveCard] = useState(null)

    const services = [
        {
            title: 'Website Design',
            description: 'We create modern, visually engaging website designs that reflect your brand identity and deliver a smooth user experience.',
            icon: image.icon1,
            img: image.d10
        },
        {
            title: 'Hosting & Security',
            description: 'Reliable hosting and essential security practices help keep your website protected, accessible, and running smoothly.',
            icon: image.icon2,
            img: image.d4
        },
        {
            title: 'Content Writing',
            description: 'We craft clear, engaging website content that communicates your message and helps visitors understand your business.',
            icon: image.icon3,
            img: image.d5
        },
        {
            title: 'Web Maintenance',
            description: 'Keep your website updated, secure, and performing well with ongoing maintenance and regular improvements.',
            icon: image.icon4,
            img: image.d6
        },
    ]

    // Card Animation
    const cardVar = {
        initial: {
            y: 0,
            rotateX: 0,
            rotateY: 0,
            borderColor: 'rgba(255,255,255,0.1)',
            backgroundColor: 'rgba(255,255,255,0.03)',
        },

        hover: {
            y: -10,
            rotateX: 3,
            rotateY: -3,
            borderColor: 'rgba(132,204,22,0.8)',
            backgroundColor: 'rgba(132,204,22,0.08)',
            transition: {
                duration: 0.4,
                ease: 'easeOut',
            },
        },
    }

    // Background Image Animation
    const imgVar = {
        initial: {
            x: 100,
            opacity: 0,
        },

        hover: {
            x: 0,
            opacity: 0.25,
            transition: {
                duration: 0.8,
                ease: 'easeOut',
            },
        },
    }

    // Bottom Line Animation
    const lineVar = {
        initial: {
            width: 40,
        },

        hover: {
            width: '100%',
            transition: {
                duration: 0.5,
                ease: 'easeOut',
            },
        },
    }

    return (
        <section className="w-full overflow-hidden bg-black px-5 py-16 text-white sm:px-8 md:px-12 md:py-20 lg:px-20 lg:py-28">

            {/* Heading */}
            <div className="relative w-fit max-w-full">

                <Image
                    src={image.shape_g1}
                    alt=""
                    className="absolute -right-3 -top-4 h-12 w-12 sm:h-16 sm:w-16 md:-right-5 md:-top-5 md:h-20 md:w-20"
                />

                <Image
                    src={image.shape4}
                    alt=""
                    className="absolute -bottom-2 -left-2 w-2/3"
                />

                <h1 className="relative p-3 text-3xl font-heading capitalize tracking-widest sm:text-4xl md:p-4 md:text-6xl">
                    What We Do.
                </h1>

            </div>

            {/* Services */}
            <div className="mt-14 sm:mt-16 md:mt-24">

                <p className="mb-4 text-xs font-bold tracking-[0.25em] text-lime-500 sm:text-sm sm:tracking-[0.3em]">
                    OUR SERVICES
                </p>

                <h2 className="max-w-3xl text-2xl font-semibold leading-tight tracking-wide sm:text-3xl md:text-4xl lg:text-5xl">
                    Turning Ideas Into
                    <span className="text-lime-500"> Digital Experiences.</span>
                </h2>

                <p className="mt-5 max-w-2xl text-sm leading-7 text-gray-400 sm:text-base">
                    We provide creative and reliable digital solutions to help businesses
                    build their online presence and grow with confidence.
                </p>

                {/* Service Cards */}
                <div className="mt-10 grid grid-cols-1 gap-5 sm:mt-12 sm:grid-cols-2 sm:gap-6 xl:grid-cols-4">

                    {services.map((service, index) => (

                        <motion.div
                            key={service.title}

                            variants={cardVar}

                            initial="initial"

                            animate={
                                activeCard === index
                                    ? "hover"
                                    : "initial"
                            }

                            whileHover="hover"

                            onClick={() => {
                                setActiveCard(
                                    activeCard === index ? null : index
                                )
                            }}

                            style={{
                                transformStyle: 'preserve-3d',
                                perspective: 1000,
                                cursor: 'pointer',
                            }}

                            className="group relative isolate flex min-h-[320px] flex-col overflow-hidden rounded-xl border p-6 sm:min-h-[340px] sm:p-7"
                        >

                            {/* Background Image */}
                            <motion.div
                                variants={imgVar}
                                className="pointer-events-none absolute right-0 top-0 -z-10"
                            >

                                <Image
                                    src={service.img}
                                    width={200}
                                    height={200}
                                    alt=""
                                    className="h-auto w-32 object-contain sm:w-40 md:w-48"
                                />

                            </motion.div>

                            {/* Number */}
                            <span className="absolute right-5 top-5 text-sm font-bold tracking-widest text-white/20">
                                0{index + 1}
                            </span>

                            {/* Icon */}
                            <div className="flex h-16 w-16 items-center justify-center sm:h-20 sm:w-20">

                                <Image
                                    src={service.icon}
                                    alt=""
                                    className="h-14 w-14 object-contain sm:h-16 sm:w-16"
                                />

                            </div>

                            {/* Title */}
                            <div className="relative mt-7">

                                <Image
                                    src={image.shape5}
                                    alt=""
                                    className="absolute -left-3 top-1 w-14 opacity-70"
                                />

                                <h3 className="relative text-lg font-bold tracking-wider sm:text-xl">
                                    {service.title}
                                </h3>

                            </div>

                            {/* Description */}
                            <p className="mt-4 text-sm leading-7 text-gray-400">
                                {service.description}
                            </p>

                            {/* Bottom Line */}
                            <div className="mt-auto w-full pt-8">

                                <motion.div
                                    variants={lineVar}
                                    className="h-[2px] bg-lime-500"
                                />

                            </div>

                        </motion.div>

                    ))}

                </div>

            </div>

        </section>
    )
}

export default SectionOne
