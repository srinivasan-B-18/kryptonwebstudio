
'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import {
  FaInstagram,
  FaWhatsapp,
  FaArrowUpRightFromSquare,
} from 'react-icons/fa6'

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: '',
    project: '',
    details: '',
  })

  const whatsappNumber = '918838694221'

  const handleSubmit = (e) => {
    e.preventDefault()

    const message = `Hello Krypton Digital Studio!

My Name: ${formData.name}

Project Type: ${formData.project}

Project Details:
${formData.details}

I'm interested in working with you. Let's discuss my project!`

    const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`

    window.open(whatsappURL, '_blank')
  }

  return (
    <section
      id="contactUs"
      className="relative min-h-screen w-full overflow-hidden bg-gradient-to-br from-black via-[#14200b] to-lime-950 px-6 py-24 md:px-20"
    >

      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-lime-500/10 blur-[120px]" />

      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-lime-400/10 blur-[120px]" />

      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 md:grid-cols-2">

        {/* Left Side */}
        <div className="text-white">

          <p className="mb-6 text-sm font-semibold tracking-[0.4em] text-lime-400">
            HAVE A PROJECT IN MIND?
          </p>

          <h1 className="text-5xl font-bold tracking-wide md:text-7xl">
            Let's <span className="text-lime-400">Connect.</span>
          </h1>

          <h2 className="mt-5 text-2xl font-semibold">
            Turn Your Ideas Into Reality.
          </h2>

          <p className="mt-5 max-w-lg leading-8 text-white/60">
            Have an idea or a project waiting to come to life?
            Let's turn your vision into a powerful digital experience.
            Reach out and let's build something amazing together.
          </p>

          {/* Social Links */}
          <div className="mt-12 space-y-6">

            {/* WhatsApp */}
            <Link
              href={`https://wa.me/${whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-5"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-full border border-white/10 bg-white/5 text-2xl transition duration-300 group-hover:border-lime-400 group-hover:bg-lime-400 group-hover:text-black">
                <FaWhatsapp />
              </div>

              <div>
                <p className="text-xs tracking-widest text-white/40">
                  WHATSAPP
                </p>
                <p className="mt-1 text-lg font-semibold transition group-hover:text-lime-400">
                  Let's Chat
                </p>
              </div>

              <FaArrowUpRightFromSquare className="ml-auto text-white/40 transition group-hover:text-lime-400" />
            </Link>

            {/* Instagram */}
            <Link
              href="https://instagram.com/krypton.websites"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-5"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-full border border-white/10 bg-white/5 text-2xl transition duration-300 group-hover:border-lime-400 group-hover:bg-lime-400 group-hover:text-black">
                <FaInstagram />
              </div>

              <div>
                <p className="text-xs tracking-widest text-white/40">
                  INSTAGRAM
                </p>
                <p className="mt-1 text-lg font-semibold transition group-hover:text-lime-400">
                  @krypton.websites
                </p>
              </div>

              <FaArrowUpRightFromSquare className="ml-auto text-white/40 transition group-hover:text-lime-400" />
            </Link>

          </div>

          {/* Availability */}
          <div className="mt-12 flex items-center gap-3">
            <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-lime-400" />
            <p className="text-sm tracking-wide text-white/50">
              Available for freelance projects
            </p>
          </div>

        </div>

        {/* Right Side - Contact Form */}
        <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-7 text-white shadow-2xl backdrop-blur-xl md:p-10">

          <div className="mb-8">
            <h2 className="text-3xl font-bold">
              Start a Project<span className="text-lime-400">.</span>
            </h2>

            <p className="mt-3 text-sm leading-6 text-white/50">
              Share your ideas and let's discuss how we can bring them to life.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">

            {/* Name */}
            <div>
              <label className="mb-2 block text-sm font-medium text-white/80">
                Your Name
              </label>

              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                placeholder="Enter your name"
                className="w-full rounded-xl border border-white/10 bg-black/30 p-4 text-sm outline-none transition placeholder:text-white/30 focus:border-lime-400"
              />
            </div>

            {/* Project Type */}
            <div>
              <label className="mb-2 block text-sm font-medium text-white/80">
                Project Type
              </label>

              <select
                required
                value={formData.project}
                onChange={(e) =>
                  setFormData({ ...formData, project: e.target.value })
                }
                className="w-full rounded-xl border border-white/10 bg-black/30 p-4 text-sm text-white outline-none transition focus:border-lime-400"
              >
                <option value="" disabled className="bg-black">
                  Select a service
                </option>
                <option className="bg-black">Personal Website</option>
                <option className="bg-black">Business Website</option>
                <option className="bg-black">E-Commerce Website</option>
                <option className="bg-black">Admin Dashboard</option>
                <option className="bg-black">Landing Page</option>
                <option className="bg-black">Website Redesign</option>
                <option className="bg-black">Other</option>
              </select>
            </div>

            {/* Project Details */}
            <div>
              <label className="mb-2 block text-sm font-medium text-white/80">
                Project Details
              </label>

              <textarea
                required
                rows="4"
                value={formData.details}
                onChange={(e) =>
                  setFormData({ ...formData, details: e.target.value })
                }
                placeholder="Tell me about your project..."
                className="w-full resize-none rounded-xl border border-white/10 bg-black/30 p-4 text-sm outline-none transition placeholder:text-white/30 focus:border-lime-400"
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="group flex w-full items-center justify-center gap-3 rounded-xl bg-lime-400 py-4 font-bold tracking-widest text-black transition duration-300 hover:bg-lime-300 hover:shadow-[0_0_30px_rgba(163,230,53,0.2)]"
            >
              <FaWhatsapp className="text-xl" />
              SEND VIA WHATSAPP
              <FaArrowUpRightFromSquare className="transition group-hover:translate-x-1 group-hover:-translate-y-1" />
            </button>

            <p className="text-center text-xs text-white/30">
              You'll be redirected to WhatsApp to send your enquiry.
            </p>

          </form>
        </div>

      </div>
    </section>
  )
}

export default ContactUs
