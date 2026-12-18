
import { image } from '@/assets/assets'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import { FaArrowUpRightFromSquare } from 'react-icons/fa6'

const SectionFive = () => {

  const projects = [
    {
      number: '01',
      name: 'WOODCRAFT',
      category: 'Furniture E-Commerce',
      description: 'A modern furniture shopping experience with elegant product displays and a seamless shopping journey.',
      tech: ['Next.js', 'Tailwind CSS'],
      img: image.p1,
      link: 'https://wooden-craft-one.vercel.app/'
    },
    {
      number: '03',
      name: 'Raja Fitness Studio',
      category: 'Fitness Gym',
      description: 'A modern fitness website showcasing gym programs, expert trainers, membership plans, and facilities through a bold and engaging digital experience.',
      tech: ['Next.js', 'Tailwind CSS'],
      img: image.p3,
      link: 'https://rajafitnessdemo.vercel.app/'
    },
    {
      number: '02',
      name: 'FAGGRO',
      category: 'Agriculture & E-Commerce',
      description: 'A digital platform for supplying fresh vegetables, agricultural products, and seeds through a simple online experience.',
      tech: ['Next.js', 'Tailwind CSS'],
      img: image.p2,
      link: 'https://faggro.vercel.app'
    }
  ]

  return (
    <section id="projects" className="min-h-screen w-full bg-olive-900 px-6 py-20 text-white sm:px-10 md:px-14 lg:px-20 lg:py-28">

      <div className="tracking-widest">

        <p className="mb-5 text-sm font-bold tracking-[0.3em] text-lime-400">
          OUR SELECTED WORK
        </p>

        <h1 className="font-press text-3xl leading-relaxed sm:text-4xl md:text-5xl">
          Featured Projects<span className="text-lime-500">.</span>
        </h1>

        <Image
          src={image.shape4}
          width={200}
          height={60}
          alt=""
          className="mt-3 w-32 sm:w-48"
        />

        <p className="mt-6 flex flex-wrap items-center gap-3 text-base font-semibold uppercase sm:text-lg md:text-xl">
          Ideas Into Reality
          <Image src={image.shape_g2} width={40} height={40} alt="" />
          Results Into Experiences.
        </p>

        <p className="mt-4 max-w-2xl text-sm font-medium leading-7 text-gray-300 sm:text-base md:text-lg">
          Explore a collection of websites and digital experiences crafted
          with creativity, modern technology, and attention to detail.
        </p>

      </div>

      <div className="mt-14 grid grid-cols-1 gap-14 lg:grid-cols-2 lg:gap-12">

        {projects.map((project) => (
          <div key={project.number} className="group min-w-0">

            <div className="relative h-[240px] w-full overflow-hidden rounded-xl bg-black sm:h-[320px] lg:h-[380px]">

              <Image
                src={project.img}
                alt={`${project.name} website preview`}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-black/20 transition-all duration-500 group-hover:bg-black/5" />

              <span className="absolute left-4 top-4 rounded-full border border-white/20 bg-black/60 px-4 py-2 text-xs tracking-widest backdrop-blur-md sm:left-6 sm:top-6">
                PROJECT {project.number}
              </span>

              <Link
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${project.name} project`}
                className="absolute bottom-4 right-4 flex h-11 w-11 items-center justify-center rounded-full bg-lime-500 text-black transition-all duration-300 hover:scale-110 hover:bg-white sm:bottom-6 sm:right-6 sm:h-14 sm:w-14"
              >
                <FaArrowUpRightFromSquare />
              </Link>

            </div>

            <div className="mt-6">

              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-lime-400">
                {project.category}
              </p>

              <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">

                <h2 className="text-2xl font-bold tracking-wider sm:text-3xl">
                  {project.name}
                </h2>

                <div className="flex flex-wrap gap-3">
                  {project.tech.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-white/20 px-4 py-2 text-xs text-gray-300 transition-colors group-hover:border-lime-500/50"
                    >
                      {item}
                    </span>
                  ))}
                </div>

              </div>

              <p className="mt-4 max-w-xl text-sm leading-7 text-gray-400 sm:text-base">
                {project.description}
              </p>

              <Link
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold tracking-widest text-lime-400 transition-colors hover:text-white"
              >
                EXPLORE PROJECT <FaArrowUpRightFromSquare />
              </Link>

            </div>

          </div>
        ))}

      </div>

    </section>
  )
}

export default SectionFive
