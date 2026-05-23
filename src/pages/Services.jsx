import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

const services = [
  {
    icon: '✍️',
    title: 'Content Writing',
    who: 'For DeFi protocols, NFT projects, and Web3 startups',
    items: [
      'Launch threads and announcement copy',
      'Educational breakdowns and explainers',
      'Newsletter and long-form content',
      'Brand voice development',
      'Campaign narratives and storytelling',
    ],
    accent: 'gold',
  },
  {
    icon: '🎨',
    title: 'Graphics & Visuals',
    who: 'For brands that need visual consistency',
    items: [
      'Social media graphics and templates',
      'Campaign visual assets',
      'Announcement and launch graphics',
      'Banner and cover designs',
      'Brand collateral for Web3 platforms',
    ],
    accent: 'orange',
  },
  {
    icon: '🏛️',
    title: 'Community Management',
    who: 'For projects serious about retention',
    items: [
      'Discord and Telegram management',
      'Engagement campaigns and events',
      'Ambassador program coordination',
      'Community health and moderation',
      'Monthly growth reporting',
    ],
    accent: 'gold',
  },
  {
    icon: '🎙️',
    title: 'Space Hosting',
    who: 'For projects that want live audience presence',
    items: [
      'X (Twitter) Spaces hosting',
      'Panel coordination and speaker booking',
      'AMA sessions with founders',
      'Series production and scheduling',
      'Recap content from sessions',
    ],
    accent: 'orange',
  },
  {
    icon: '🤝',
    title: 'Ambassador & Partnerships',
    who: 'For projects expanding their reach',
    items: [
      'Brand ambassador representation',
      'Partnership content and co-marketing',
      'Community cross-promotion',
      'KOL-level distribution',
      'Long-term brand advocacy',
    ],
    accent: 'gold',
  },
]

export default function Services() {
  return (
    <div className="min-h-screen pt-24">
      <div className="max-w-6xl mx-auto px-6 py-16">
        {/* Header */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-gold text-xs uppercase tracking-[0.3em] mb-3"
        >
          What I Offer
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight"
        >
          Services built for
          <br />
          <span className="text-gradient-gold">Web3 brands.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-gray-400 text-lg max-w-xl mb-16"
        >
          Everything a Web3 project needs on the creative and community side — under one roof.
        </motion.p>

        {/* Services grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-24">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`card-dark rounded-sm p-7 ${i === 4 ? 'md:col-span-2' : ''}`}
            >
              <div className="flex items-start gap-4 mb-5">
                <div
                  className={`w-12 h-12 rounded-sm flex items-center justify-center text-2xl flex-shrink-0 ${
                    s.accent === 'gold'
                      ? 'bg-gold/10 border border-gold/30'
                      : 'bg-orange-accent/10 border border-orange-accent/30'
                  }`}
                >
                  {s.icon}
                </div>
                <div>
                  <h3 className="text-white font-bold text-xl mb-1">{s.title}</h3>
                  <p className={`text-xs uppercase tracking-wider ${s.accent === 'gold' ? 'text-gold/70' : 'text-orange-accent/70'}`}>
                    {s.who}
                  </p>
                </div>
              </div>

              <ul className="space-y-2">
                {s.items.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-gray-400 text-sm">
                    <span className={`mt-1.5 w-1 h-1 rounded-full flex-shrink-0 ${s.accent === 'gold' ? 'bg-gold' : 'bg-orange-accent'}`} />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* How it works */}
        <div className="section-divider mb-16" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10"
        >
          <p className="text-gold text-xs uppercase tracking-[0.3em] mb-3">Process</p>
          <h2 className="text-3xl font-bold text-white">How we work together</h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-24">
          {[
            { step: '01', title: 'Discovery', desc: "We talk about your project, goals, and what success looks like." },
            { step: '02', title: 'Proposal', desc: "I send a scoped proposal with deliverables, timeline, and rate." },
            { step: '03', title: 'Execution', desc: "I deliver the work with regular check-ins and feedback rounds." },
            { step: '04', title: 'Launch', desc: "Work goes live. I track performance and adjust where needed." },
          ].map((p, i) => (
            <motion.div
              key={p.step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12 }}
              className="relative"
            >
              <div className="text-5xl font-bold text-gold/10 mb-3">{p.step}</div>
              <h3 className="text-gold font-bold mb-2">{p.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{p.desc}</p>
              {i < 3 && (
                <div className="hidden lg:block absolute top-6 right-0 w-1/2 h-px bg-gradient-to-r from-gold/30 to-transparent" />
              )}
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="gold-border-glow rounded-sm p-10 text-center"
        >
          <p className="text-gold text-xs uppercase tracking-[0.3em] mb-3">Ready?</p>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Interested? Let&apos;s talk.
          </h2>
          <p className="text-gray-400 mb-8 max-w-md mx-auto">
            Tell me about your project and what you need. I&apos;ll get back to you within 24 hours.
          </p>
          <Link to="/contact" className="btn-gold px-10 py-4 rounded-sm text-sm uppercase tracking-widest font-bold">
            Start a Conversation
          </Link>
        </motion.div>
      </div>
    </div>
  )
}
