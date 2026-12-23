
import Link from 'next/link'
import React from 'react'
import {
  FaInstagram,
  FaWhatsapp,
  FaArrowUpRightFromSquare,
  FaArrowUp,
  FaEnvelope
} from 'react-icons/fa6'

const Footer = () => {
  return (
    <footer className="relative overflow-hidden bg-[#070908] text-white px-6 md:px-20 pt-24 pb-8">

      {/* Background Glow */}
      <div className="absolute top-0 right-0 w-[450px] h-[450px] bg-lime-500/10 blur-[150px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto">

        {/* Main CTA */}
        <div className="pb-20 border-b border-white/10">

          <p className="text-lime-400 text-xs tracking-[0.4em] mb-7">
            HAVE A PROJECT IN MIND?
          </p>

          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-10">

            <h1 className="text-5xl md:text-8xl font-bold tracking-tight leading-[1.1]">
              LET'S BUILD
              <br />
              <span className="text-lime-400">SOMETHING</span>
              <br />
              GREAT.
            </h1>

            <Link
              href="mailto:krypton.websites@gmail.com"
              className="group flex items-center gap-4 bg-lime-400 text-black px-8 py-5 rounded-full font-semibold hover:bg-white transition-all duration-300"
            >
              Start a Project
              <FaArrowUpRightFromSquare className="group-hover:rotate-45 transition-transform" />
            </Link>

          </div>
        </div>

        {/* Footer Main Content */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 py-16">

          {/* Brand */}
          <div className="md:col-span-5">

            <h2 className="font-press text-3xl md:text-4xl text-white tracking-widest">
              KRYPTON<span className="text-lime-400">.</span>
            </h2>

            <p className="text-gray-400 leading-8 mt-7 max-w-sm">
              We transform ideas into meaningful digital experiences
              through creative design, modern technology and thoughtful development.
            </p>

            <div className="flex gap-4 mt-8">

              <Link
                href="https://instagram.com/krypton.websites"
                target="_blank"
                aria-label="Instagram"
                className="w-12 h-12 rounded-full border border-white/15 flex items-center justify-center text-gray-300 hover:bg-lime-400 hover:text-black hover:border-lime-400 transition"
              >
                <FaInstagram />
              </Link>

              <Link
                href="mailto:krypton.websites@gmail.com"
                aria-label="Email"
                className="w-12 h-12 rounded-full border border-white/15 flex items-center justify-center text-gray-300 hover:bg-lime-400 hover:text-black hover:border-lime-400 transition"
              >
                <FaEnvelope />
              </Link>

              <Link
                href="https://wa.me/918838694221"
                target="_blank"
                aria-label="WhatsApp"
                className="w-12 h-12 rounded-full border border-white/15 flex items-center justify-center text-gray-300 hover:bg-lime-400 hover:text-black hover:border-lime-400 transition"
              >
                <FaWhatsapp />
              </Link>

            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">

            <h3 className="text-xs text-lime-400 tracking-[0.3em] mb-8">
              EXPLORE
            </h3>

            <ul className="space-y-5 text-gray-400">
              <li><Link href="/" className="hover:text-lime-400 transition">Home</Link></li>
              <li><Link href="/about" className="hover:text-lime-400 transition">About</Link></li>
            </ul>

          </div>

          {/* Contact */}
          <div className="md:col-span-4">

            <h3 className="text-xs text-lime-400 tracking-[0.3em] mb-8">
              GET IN TOUCH
            </h3>

            <Link
              href="mailto:krypton.websites@gmail.com"
              className="text-lg md:text-xl hover:text-lime-400 transition break-all"
            >
              krypton.websites@gmail.com
            </Link>

            <p className="text-gray-500 text-sm mt-5 leading-7">
              Available for freelance projects,
              creative collaborations and new opportunities.
            </p>

          </div>

        </div>

        {/* Large Brand Text */}
        <div className="border-t border-white/10 pt-8">

          <div className="overflow-hidden">
            <h1 className="text-[16vw] leading-[0.85] font-black tracking-[-0.08em] text-white/[0.035] text-center select-none">
              KRYPTON
            </h1>
          </div>
        </div>

      </div>
    </footer>
  )
}

export default Footer
