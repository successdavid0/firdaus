import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import pfp from '../assets/pfp.jpg'

const dimensions = [
  {
    icon: '✍️',
    title: 'Content Writing',
    desc: 'Long-form threads, launch copy, educational content, and campaign narratives that cut through the noise in crypto.',
  },
  {
    icon: '🏛️',
    title: 'Community',
    desc: 'Building and managing communities that have real conversation, not just announcements — organic growth with purpose.',
  },
  {
    icon: '🎙️',
    title: 'Space Hosting',
    desc: 'Live X Spaces with real alpha — structured conversations that bring in the right voices and keep audiences coming back.',
  },
]

export default function About() {
  return (
    <div className="min-h-screen pt-24">
      <div className="max-w-6xl mx-auto px-6 py-16">
        {/* Section label */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-gold text-xs uppercase tracking-[0.3em] mb-3"
        >
          About Me
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl md:text-6xl font-bold text-white mb-16 leading-tight"
        >
          The person behind
          <br />
          <span className="text-gradient-gold">the work.</span>
        </motion.h1>

        {/* Main bio section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start mb-24">
          {/* Photo */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative"
          >
            <div className="relative inline-block w-full max-w-sm">
              <div className="absolute inset-0 rounded-sm gold-glow opacity-60" />
              <img
                src={pfp}
                alt="Firdaus Ajoke"
                className="w-full aspect-[4/5] object-cover object-top rounded-sm border border-gold/40 relative z-10"
              />
              {/* Decorative corner accents */}
              <div className="absolute -top-2 -left-2 w-8 h-8 border-t-2 border-l-2 border-gold z-20" />
              <div className="absolute -bottom-2 -right-2 w-8 h-8 border-b-2 border-r-2 border-gold z-20" />
            </div>

            {/* Floating badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6 }}
              className="absolute -bottom-4 -right-4 md:right-0 bg-dark-700 border border-gold/40 px-4 py-3 rounded-sm z-20 gold-border-glow"
            >
              <p className="text-gold text-xs uppercase tracking-widest font-bold">Open to Work</p>
              <p className="text-gray-400 text-xs mt-0.5">Web3 Projects Welcome</p>
            </motion.div>
          </motion.div>

          {/* Story */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="space-y-6 text-gray-300 text-base leading-relaxed"
          >
            <p>
              I&apos;m <span className="text-white font-semibold">Adekeye Firdaus Ajoke</span> — a Web3 creative who entered the space and never looked back. My work sits at the intersection of great writing, real community building, and conversations worth having.
            </p>
            <p>
              The crypto world moves fast and talks loud. Most content disappears in minutes. I create work that sticks — threads people screenshot and share, communities that stay active past the launch hype, Spaces that become recurring appointments on people&apos;s calendars.
            </p>
            <p>
              I&apos;ve worked with DeFi protocols, NFT collections, and Web3 infrastructure projects. I know the language, I understand the culture, and I care about outcomes — not just deliverables.
            </p>
            <p>
              If you&apos;re building something in Web3 and need a creative partner who can hold the pen <em>and</em> the microphone, let&apos;s talk.
            </p>

            <div className="pt-4 flex flex-wrap gap-4">
              <Link to="/portfolio" className="btn-gold px-6 py-3 rounded-sm text-sm uppercase tracking-widest">
                See My Work
              </Link>
              <Link to="/contact" className="btn-outline-gold px-6 py-3 rounded-sm text-sm uppercase tracking-widest">
                Get in Touch
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Three dimensions */}
        <div className="section-divider mb-16" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-10"
        >
          <p className="text-gold text-xs uppercase tracking-[0.3em] mb-3">What I Do</p>
          <h2 className="text-3xl font-bold text-white">Three dimensions, one creative.</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-24">
          {dimensions.map((d, i) => (
            <motion.div
              key={d.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="card-dark rounded-sm p-6"
            >
              <div className="text-3xl mb-4">{d.icon}</div>
              <h3 className="text-gold font-bold text-lg mb-3">{d.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{d.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Testimonials placeholder */}
        <div className="section-divider mb-16" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10"
        >
          <p className="text-gold text-xs uppercase tracking-[0.3em] mb-3">Collaborators Say</p>
          <h2 className="text-3xl font-bold text-white">Testimonials</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            {
              quote: "Firdaus brought our protocol's story to life. The content she produced got more organic reach than our paid campaigns.",
              name: 'Project Lead, DeFi Protocol',
              project: 'DeFi',
            },
            {
              quote: "Our community engagement doubled in the month we worked with Firdaus. She knows how to make people want to show up.",
              name: 'Community Manager, NFT Project',
              project: 'NFT',
            },
          ].map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="card-dark rounded-sm p-6 relative"
            >
              <div className="text-gold/30 text-6xl font-serif absolute top-4 left-5 leading-none">&ldquo;</div>
              <p className="text-gray-300 text-sm leading-relaxed italic mb-4 mt-4">{t.quote}</p>
              <div className="border-t border-gold/20 pt-3">
                <p className="text-white font-semibold text-sm">{t.name}</p>
                <p className="text-gold text-xs uppercase tracking-wider mt-0.5">{t.project} Space</p>
              </div>
              <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
            </motion.div>
          ))}
        </div>

        <p className="text-gray-600 text-xs text-center mt-6 italic">
          * Placeholder testimonials — to be replaced with real quotes from collaborators.
        </p>
      </div>
    </div>
  )
}
