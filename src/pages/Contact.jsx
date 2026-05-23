import { useState } from 'react'
import { motion } from 'framer-motion'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    // Replace this with your actual form submission logic (Formspree, EmailJS, etc.)
    setSent(true)
  }

  return (
    <div className="min-h-screen pt-24">
      <div className="max-w-6xl mx-auto px-6 py-16">
        {/* Header */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-gold text-xs uppercase tracking-[0.3em] mb-3"
        >
          Get in Touch
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight"
        >
          Let&apos;s build
          <br />
          <span className="text-gradient-gold">something great.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-gray-400 text-lg max-w-xl mb-16"
        >
          Open to collabs, partnerships, and opportunities. Reach out and I&apos;ll get back within 24 hours.
        </motion.p>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="lg:col-span-3"
          >
            {sent ? (
              <div className="gold-border-glow rounded-sm p-12 text-center">
                <div className="text-4xl mb-4">✓</div>
                <h3 className="text-gold font-bold text-xl mb-2">Message sent!</h3>
                <p className="text-gray-400">
                  Thanks for reaching out. I&apos;ll be in touch within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="text-xs uppercase tracking-widest text-gray-500 block mb-2">
                      Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      className="w-full bg-dark-700 border border-gold/20 text-white placeholder-gray-600 px-4 py-3 rounded-sm text-sm focus:outline-none focus:border-gold/60 focus:shadow-[0_0_15px_rgba(201,168,76,0.2)] transition-all duration-200"
                    />
                  </div>
                  <div>
                    <label className="text-xs uppercase tracking-widest text-gray-500 block mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="your@email.com"
                      className="w-full bg-dark-700 border border-gold/20 text-white placeholder-gray-600 px-4 py-3 rounded-sm text-sm focus:outline-none focus:border-gold/60 focus:shadow-[0_0_15px_rgba(201,168,76,0.2)] transition-all duration-200"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs uppercase tracking-widest text-gray-500 block mb-2">
                    Subject *
                  </label>
                  <input
                    type="text"
                    name="subject"
                    required
                    value={form.subject}
                    onChange={handleChange}
                    placeholder="Collab, opportunity, or partnership..."
                    className="w-full bg-dark-700 border border-gold/20 text-white placeholder-gray-600 px-4 py-3 rounded-sm text-sm focus:outline-none focus:border-gold/60 focus:shadow-[0_0_15px_rgba(201,168,76,0.2)] transition-all duration-200"
                  />
                </div>

                <div>
                  <label className="text-xs uppercase tracking-widest text-gray-500 block mb-2">
                    Message *
                  </label>
                  <textarea
                    name="message"
                    required
                    value={form.message}
                    onChange={handleChange}
                    rows={6}
                    placeholder="Tell me about your project and what you need..."
                    className="w-full bg-dark-700 border border-gold/20 text-white placeholder-gray-600 px-4 py-3 rounded-sm text-sm focus:outline-none focus:border-gold/60 focus:shadow-[0_0_15px_rgba(201,168,76,0.2)] transition-all duration-200 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="btn-gold w-full py-4 rounded-sm text-sm uppercase tracking-widest font-bold"
                >
                  Send Message
                </button>
              </form>
            )}
          </motion.div>

          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="lg:col-span-2 space-y-6"
          >
            {/* Availability */}
            <div className="card-dark rounded-sm p-6">
              <div className="flex items-center gap-2 mb-3">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <p className="text-green-400 text-xs uppercase tracking-widest">Open to new projects</p>
              </div>
              <p className="text-gray-400 text-sm">
                Currently available for Web3 content, community, and space hosting work. Response time: within 24h.
              </p>
            </div>

            {/* Email */}
            <div className="card-dark rounded-sm p-6">
              <p className="text-xs uppercase tracking-widest text-gray-600 mb-2">Email</p>
              <a
                href="mailto:firdaus@email.com"
                className="text-gold hover:text-gold-light transition-colors duration-200 font-medium"
              >
                firdaus@email.com
              </a>
              <p className="text-gray-600 text-xs mt-1">
                Replace with your professional email
              </p>
            </div>

            {/* Social */}
            <div className="card-dark rounded-sm p-6">
              <p className="text-xs uppercase tracking-widest text-gray-600 mb-4">Socials</p>
              <div className="space-y-3">
                <a
                  href="https://x.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-gray-400 hover:text-gold transition-colors duration-200 group"
                >
                  <span className="w-8 h-8 rounded-sm border border-gold/20 group-hover:border-gold/50 flex items-center justify-center text-sm transition-colors duration-200">
                    𝕏
                  </span>
                  <span className="text-sm">@firdausajoke</span>
                </a>
              </div>
              <p className="text-gray-600 text-xs mt-4 italic">
                More social links to be added (LinkedIn, Telegram, Discord)
              </p>
            </div>

            {/* What to include */}
            <div className="card-dark rounded-sm p-6">
              <p className="text-xs uppercase tracking-widest text-gray-600 mb-3">In your message</p>
              <ul className="space-y-2 text-gray-400 text-sm">
                {[
                  'What your project is about',
                  'What service you need',
                  'Timeline and budget range',
                  'Any examples you like',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="text-gold mt-1">→</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
