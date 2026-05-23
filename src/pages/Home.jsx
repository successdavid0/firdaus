import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import pfp from '../assets/pfp.jpg'

const roles = ['Crypto Content Writer', 'Community Creative', 'Space Host']

const featuredWork = [
  {
    id: 1,
    title: 'DeFi Protocol Launch Campaign',
    type: 'Content Writing',
    desc: 'Wrote the full content suite for a DeFi protocol launch — threads, announcements, and educational breakdowns.',
    tag: 'Content',
  },
  {
    id: 2,
    title: 'NFT Collection Brand Voice',
    type: 'Copywriting',
    desc: "Crafted the brand voice and community messaging for an NFT collection's mint campaign.",
    tag: 'Content',
  },
  {
    id: 3,
    title: 'Community Growth Campaign',
    type: 'Community',
    desc: "Led a 30-day community engagement sprint that doubled a protocol's Discord activity.",
    tag: 'Community',
  },
  {
    id: 4,
    title: 'Alpha Space Series',
    type: 'Space Hosting',
    desc: 'Hosted a weekly X Spaces series covering market alpha, featuring founders and analysts.',
    tag: 'Spaces',
  },
]

const tagColors = {
  Content: 'text-gold border-gold/40 bg-gold/10',
  Community: 'text-orange-accent border-orange-accent/40 bg-orange-accent/10',
  Spaces: 'text-purple-400 border-purple-400/40 bg-purple-400/10',
}

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.12, ease: 'easeOut' },
  }),
}

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="min-h-screen flex flex-col justify-center relative overflow-hidden px-6">
        {/* Background glow */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold/5 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute top-1/2 right-0 w-[300px] h-[300px] bg-orange-accent/5 rounded-full blur-[80px] pointer-events-none" />

        <div className="max-w-6xl mx-auto w-full pt-24 pb-16 flex flex-col md:flex-row items-center gap-12">
          {/* Text side */}
          <div className="flex-1">
            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={0}
              className="text-gold text-sm uppercase tracking-[0.3em] mb-4 font-medium"
            >
              Web3 Creative
            </motion.p>

            <motion.h1
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={1}
              className="text-5xl md:text-7xl font-bold leading-none mb-4"
            >
              <span className="text-white">Adekeye</span>
              <br />
              <span className="text-gradient-gold">Firdaus</span>
            </motion.h1>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={2}
              className="flex flex-wrap gap-2 mb-6"
            >
              {roles.map((r) => (
                <span
                  key={r}
                  className="text-sm border border-gold/40 text-gold/80 px-3 py-1 rounded-sm tracking-wide"
                >
                  {r}
                </span>
              ))}
            </motion.div>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={3}
              className="text-gray-300 text-lg md:text-xl leading-relaxed max-w-lg mb-10"
            >
              I turn complex Web3 ideas into sharp content, build communities that actually stay, and host Spaces that people show up for.
            </motion.p>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={4}
              className="flex flex-wrap gap-4"
            >
              <Link to="/contact" className="btn-gold px-8 py-3.5 rounded-sm text-sm uppercase tracking-widest font-bold">
                Let&apos;s Work Together
              </Link>
              <Link to="/portfolio" className="btn-outline-gold px-8 py-3.5 rounded-sm text-sm uppercase tracking-widest">
                See My Work
              </Link>
            </motion.div>
          </div>

          {/* Photo side */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
            className="flex-shrink-0"
          >
            <div className="relative w-64 h-64 md:w-80 md:h-80">
              <div className="absolute inset-0 rounded-full gold-glow animate-glow-pulse" />
              <img
                src={pfp}
                alt="Firdaus Ajoke"
                className="w-full h-full rounded-full object-cover object-top border-2 border-gold/50 relative z-10"
              />
              <div className="absolute -bottom-2 -right-2 w-full h-full rounded-full border border-gold/20 z-0" />
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-gray-600 text-xs uppercase tracking-widest">Scroll</span>
          <div className="w-px h-12 bg-gradient-to-b from-gold/50 to-transparent animate-pulse" />
        </motion.div>
      </section>

      {/* Featured work preview */}
      <section className="max-w-6xl mx-auto px-6 py-20" id="work">
        <div className="section-divider mb-16" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <p className="text-gold text-xs uppercase tracking-[0.3em] mb-3">Selected Work</p>
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Featured Projects
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {featuredWork.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="card-dark rounded-sm p-6"
            >
              <div className="flex items-start justify-between mb-3">
                <span className={`text-xs uppercase tracking-widest border px-2.5 py-1 rounded-sm ${tagColors[item.tag]}`}>
                  {item.type}
                </span>
              </div>
              <h3 className="text-white font-semibold text-lg mb-2">{item.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center mt-10"
        >
          <Link to="/portfolio" className="btn-outline-gold px-8 py-3 rounded-sm text-sm uppercase tracking-widest">
            View All Work
          </Link>
        </motion.div>
      </section>

      {/* Quick stats */}
      <section className="bg-dark-800 border-y border-gold/10 py-14">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { num: '50+', label: 'Projects Delivered' },
            { num: '30+', label: 'Web3 Brands' },
            { num: '15+', label: 'Spaces Hosted' },
            { num: '3+', label: 'Years in Web3' },
          ].map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <div className="text-3xl md:text-4xl font-bold text-gradient-gold mb-1">{s.num}</div>
              <div className="text-gray-500 text-sm uppercase tracking-wider">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  )
}
