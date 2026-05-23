import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const categories = ['All', 'Content', 'Graphics', 'Community', 'Spaces']

const projects = [
  {
    id: 1,
    title: 'DeFi Protocol Launch Threads',
    type: 'Content',
    tag: 'Content Writing',
    brief: 'Full educational thread series explaining a new DeFi protocol to retail audiences.',
    outcome: '300K+ impressions, 5K+ bookmarks across the series.',
    client: 'DeFi Protocol',
    color: 'from-gold/20 to-dark-800',
    icon: '📝',
  },
  {
    id: 2,
    title: 'NFT Collection Mint Campaign',
    type: 'Content',
    tag: 'Copywriting',
    brief: "Wrote the brand voice, announcements, and countdown content for a 10K NFT collection's mint.",
    outcome: 'Sold out within 48 hours of launch.',
    client: 'NFT Project',
    color: 'from-purple-900/30 to-dark-800',
    icon: '🎨',
  },
  {
    id: 3,
    title: 'Web3 Brand Identity Graphics',
    type: 'Graphics',
    tag: 'Visual Design',
    brief: 'Designed announcement graphics, banner templates, and social media assets for a Web3 brand.',
    outcome: 'Established visual consistency across all brand channels.',
    client: 'Web3 Startup',
    color: 'from-orange-accent/20 to-dark-800',
    icon: '🖼️',
  },
  {
    id: 4,
    title: 'Community Engagement Sprint',
    type: 'Community',
    tag: 'Community',
    brief: 'Led a 30-day community engagement campaign including AMAs, contests, and daily prompts.',
    outcome: 'Discord DAU increased by 220%. Server grew by 8K members.',
    client: 'L1 Blockchain Project',
    color: 'from-blue-900/30 to-dark-800',
    icon: '🏛️',
  },
  {
    id: 5,
    title: 'Alpha X Spaces Series',
    type: 'Spaces',
    tag: 'Space Hosting',
    brief: 'Weekly X Spaces series featuring DeFi founders, analysts, and alpha callers.',
    outcome: 'Averaged 2K live listeners per session. 12-episode run.',
    client: 'Independent',
    color: 'from-green-900/30 to-dark-800',
    icon: '🎙️',
  },
  {
    id: 6,
    title: 'Ambassador Program Content',
    type: 'Content',
    tag: 'Content Writing',
    brief: "Created the content kit and messaging guide for a protocol's ambassador program.",
    outcome: 'Used by 80+ ambassadors across 15 countries.',
    client: 'GameFi Protocol',
    color: 'from-gold/15 to-dark-800',
    icon: '🌍',
  },
  {
    id: 7,
    title: 'Campaign Social Graphics Pack',
    type: 'Graphics',
    tag: 'Visual Design',
    brief: 'Designed 40+ social graphics for a TGE (Token Generation Event) campaign.',
    outcome: 'Campaign reached 1M+ unique accounts over 3 weeks.',
    client: 'DeFi Launchpad',
    color: 'from-orange-accent/15 to-dark-800',
    icon: '🖌️',
  },
  {
    id: 8,
    title: 'Twitter Community Build',
    type: 'Community',
    tag: 'Community',
    brief: 'Managed and grew a Web3 project Twitter account from 2K to 15K followers in 6 months.',
    outcome: '650% follower growth, consistent 4–8% engagement rate.',
    client: 'DAO Project',
    color: 'from-indigo-900/30 to-dark-800',
    icon: '🚀',
  },
]

const tagStyles = {
  'Content Writing': 'text-gold border-gold/40 bg-gold/10',
  Copywriting: 'text-amber-400 border-amber-400/40 bg-amber-400/10',
  'Visual Design': 'text-orange-accent border-orange-accent/40 bg-orange-accent/10',
  Community: 'text-blue-400 border-blue-400/40 bg-blue-400/10',
  'Space Hosting': 'text-green-400 border-green-400/40 bg-green-400/10',
}

export default function Portfolio() {
  const [active, setActive] = useState('All')

  const filtered = active === 'All' ? projects : projects.filter((p) => p.type === active)

  return (
    <div className="min-h-screen pt-24">
      <div className="max-w-6xl mx-auto px-6 py-16">
        {/* Header */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-gold text-xs uppercase tracking-[0.3em] mb-3"
        >
          My Work
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight"
        >
          Portfolio &{' '}
          <span className="text-gradient-gold">Projects</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-gray-400 text-lg max-w-xl mb-12"
        >
          Content, graphics, community work, and Spaces — across DeFi, NFTs, DAOs, and Web3 infrastructure.
        </motion.p>

        {/* Category filter */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="flex flex-wrap gap-3 mb-12"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-5 py-2 rounded-sm text-sm uppercase tracking-widest border transition-all duration-200 ${
                active === cat
                  ? 'bg-gold text-dark-900 border-gold font-bold'
                  : 'border-gold/30 text-gray-400 hover:border-gold/60 hover:text-gold'
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filtered.map((p, i) => (
              <motion.div
                key={p.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.35, delay: i * 0.06 }}
                className="card-dark rounded-sm overflow-hidden group"
              >
                {/* Card image area */}
                <div className={`h-40 bg-gradient-to-br ${p.color} flex items-center justify-center border-b border-gold/20`}>
                  <span className="text-5xl opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300">
                    {p.icon}
                  </span>
                </div>

                {/* Card content */}
                <div className="p-5">
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <span className={`text-xs uppercase tracking-widest border px-2 py-0.5 rounded-sm ${tagStyles[p.tag]}`}>
                      {p.tag}
                    </span>
                    <span className="text-gray-600 text-xs">{p.client}</span>
                  </div>

                  <h3 className="text-white font-semibold text-base mb-2 group-hover:text-gold transition-colors duration-200">
                    {p.title}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed mb-3">{p.brief}</p>

                  <div className="border-t border-gold/10 pt-3">
                    <p className="text-xs uppercase tracking-wider text-gold/60 mb-1">Outcome</p>
                    <p className="text-gold text-sm font-medium">{p.outcome}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        <p className="text-gray-600 text-xs text-center mt-10 italic">
          * Placeholder projects — to be replaced with Firdaus&apos;s actual work samples and case studies.
        </p>
      </div>
    </div>
  )
}
