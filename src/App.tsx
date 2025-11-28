import { motion } from 'motion/react';
import { 
  TrendingUp, 
  Target, 
  Zap, 
  Users, 
  Database, 
  Search,
  Rocket,
  BarChart3,
  Heart,
  CheckCircle2,
  Brain,
  Eye,
  ArrowRight,
  Download,
  Calendar
} from 'lucide-react';
import { ServiceCard } from './components/ServiceCard';
import { ProcessStep } from './components/ProcessStep';
import { MindsetCard } from './components/MindsetCard';
import { StatBadge } from './components/StatBadge';
import { ImageWithFallback } from './components/figma/ImageWithFallback';

export default function App() {
  return (
    <div className="min-h-screen bg-[var(--color-bg)]">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-[var(--color-border-subtle)]">
        <div className="container-wide">
          <div className="flex items-center justify-between h-20">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-2xl font-bold"
            >
              <span className="bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-light)] bg-clip-text text-transparent">
                Grynd Digital
              </span>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-4"
            >
              <a href="#services" className="text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] transition-colors px-4">Services</a>
              <a href="#process" className="text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] transition-colors px-4">Process</a>
              <a href="#about" className="text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] transition-colors px-4">About</a>
              <button className="btn-primary flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                Request a Call
              </button>
            </motion.div>
          </div>
        </div>
      </nav>

      {/* SECTION 1: HERO */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-20 right-0 w-96 h-96 bg-[var(--color-accent-glow)] rounded-full blur-3xl opacity-30"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-[var(--color-accent-glow)] rounded-full blur-3xl opacity-20"></div>
        </div>

        <div className="container-wide">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Hero Content */}
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <div className="inline-block px-4 py-2 bg-[var(--color-bg-subtle)] border border-[var(--color-border)] rounded-full text-sm font-semibold text-[var(--color-primary)] mb-6">
                  Data-Driven Growth Partner
                </div>
                
                <h1 className="mb-6">
                  Grynd, Your Trusted Growth Partner. <span className="text-[var(--color-primary)]">Turning Bold Ideas into Unstoppable Brands.</span>
                </h1>
                
                <p className="lead-text mb-10 max-w-2xl">
                  At Grynd, we partner with SaaS and e-commerce teams to engineer data-driven growth, maximizing retention, and scaling brands that endure.
                </p>
                
                <div className="flex flex-wrap gap-4 mb-12">
                  <button className="btn-primary flex items-center gap-2">
                    <Calendar className="w-5 h-5" />
                    Request a Call
                  </button>
                  <button className="btn-secondary flex items-center gap-2">
                    <Download className="w-5 h-5" />
                    Download the Grynd Playbook
                  </button>
                </div>
                
                {/* Trust Stats */}
                <div className="grid grid-cols-3 gap-8 pt-8 border-t border-[var(--color-border)]">
                  <StatBadge value="60%" label="CAC Reduced" index={0} />
                  <StatBadge value="3.2x" label="LTV Uplift" index={1} />
                  <StatBadge value="85%" label="Retention Boost" index={2} />
                </div>
              </motion.div>
            </div>

            {/* Hero Visual */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="relative"
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-[var(--color-border)]">
                <ImageWithFallback 
                  src="https://images.unsplash.com/photo-1748609160056-7b95f30041f0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBkYXNoYm9hcmQlMjBhbmFseXRpY3N8ZW58MXx8fHwxNzY0MjQ1NzEzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" 
                  alt="Analytics dashboard showing growth metrics"
                  className="w-full h-auto"
                />
                {/* Overlay gradient for depth */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
              </div>
              
              {/* Floating accent card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.8 }}
                className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-6 shadow-xl border border-[var(--color-border)] hidden md:block"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-green-600">+247%</div>
                    <div className="text-sm text-[var(--color-text-muted)]">Growth This Quarter</div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 2: WHAT WE OFFER (SERVICES) */}
      <section id="services" className="section-padding bg-[var(--color-bg-alt)]">
        <div className="container-wide">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <h2 className="mb-6">What We Offer</h2>
            <p className="lead-text">
              Comprehensive growth solutions tailored for ambitious SaaS and e-commerce startups ready to scale.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <ServiceCard
              icon={Search}
              title="Market Feasibility Reports"
              description="Validate product–market fit with data-backed research: surveys, personas, TAM/SAM/SOM, pricing tests. Clear ICP insights and actionable recommendations for confident launches."
              index={0}
            />
            <ServiceCard
              icon={Target}
              title="Channel Exploration & Scaling"
              description="Rapid experiments across paid, organic, social (Meta, TikTok, Twitter), YouTube, influencers, affiliates, and offline. Iterate, benchmark ROAS, uncover top acquisition channels, and scale efficiently."
              index={1}
            />
            <ServiceCard
              icon={Rocket}
              title="Full Growth Marketing Suite"
              description="Your embedded growth marketing team-as-a-service handling strategy, execution, hiring, reporting, and continuous experiments for startup scale, CAC efficiency, and retention growth."
              index={2}
            />
            <ServiceCard
              icon={Users}
              title="Growth Partnership"
              description="Co-pilots for expansion: operational setup, new market entry, registrations, partnerships, and talent sourcing. Precision, pragmatism, and momentum for smarter, faster growth."
              index={3}
            />
          </div>
        </div>
      </section>

      {/* SECTION 3: WHAT MAKES US DIFFERENT */}
      <section className="section-padding relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-4xl opacity-30">
          <div className="absolute top-1/4 left-0 w-64 h-64 bg-[var(--color-accent-glow)] rounded-full blur-3xl"></div>
        </div>

        <div className="container relative">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="mb-6">What Makes Us Different</h2>
              <div className="space-y-6">
                <div className="flex gap-4 items-start">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-[var(--color-primary)] flex items-center justify-center mt-1">
                    <CheckCircle2 className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <h4 className="mb-2">20+ Years Combined Expertise</h4>
                    <p className="text-[var(--color-text-secondary)]">
                      Deep mastery in growth marketing across fintech, healthtech, e-commerce, and SaaS ecosystems.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-[var(--color-primary)] flex items-center justify-center mt-1">
                    <CheckCircle2 className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <h4 className="mb-2">Lean & High-Accountability</h4>
                    <p className="text-[var(--color-text-secondary)]">
                      Honest, focused approach. No fluff, no overpromising. Just results-driven execution.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-[var(--color-primary)] flex items-center justify-center mt-1">
                    <CheckCircle2 className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <h4 className="mb-2">Systems Over Shortcuts</h4>
                    <p className="text-[var(--color-text-secondary)]">
                      We build sustainable growth loops, optimize acquisition costs, and engineer retention—not chase vanity metrics.
                    </p>
                  </div>
                </div>

                <div className="p-6 bg-[var(--color-bg-subtle)] border border-[var(--color-border)] rounded-2xl mt-8">
                  <p className="text-lg italic text-[var(--color-text)]">
                    "We don't overpromise. We stay focused. We treat your growth like our own."
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="rounded-3xl overflow-hidden shadow-2xl border border-[var(--color-border)]">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1762427354251-f008b64dbc32?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncm93dGglMjBjaGFydCUyMGRhdGF8ZW58MXx8fHwxNzY0MzMwMzUwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Growth chart showing data-driven results"
                  className="w-full h-auto"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 4: THE GRYND GROWTH TOOLKIT */}
      <section className="section-padding bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-primary-dark)] text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        </div>

        <div className="container relative">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="mb-6 text-white">The Grynd Growth Toolkit</h2>
              <p className="text-xl leading-relaxed mb-8 text-white/90">
                Not ready to partner? Download <strong>The Grynd Playbook</strong>, your practical guide to scaling with data-driven testing, growth-loop iteration, and smart automation.
              </p>
              
              <ul className="space-y-4 mb-10">
                <li className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
                  <span>Proven frameworks for SaaS & e-commerce growth</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
                  <span>Channel experimentation templates</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
                  <span>Retention optimization strategies</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
                  <span>CAC & LTV calculation worksheets</span>
                </li>
              </ul>

              <button className="bg-white text-[var(--color-primary)] px-8 py-4 rounded-xl font-semibold hover:shadow-2xl transition-all duration-300 flex items-center gap-3">
                <Download className="w-5 h-5" />
                Download the Playbook
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              {/* 3D Booklet Mockup Effect */}
              <div className="relative">
                <div className="bg-white rounded-2xl shadow-2xl p-8 transform rotate-3 hover:rotate-0 transition-transform duration-500">
                  <div className="aspect-[3/4] bg-gradient-to-br from-[var(--color-bg-subtle)] to-white rounded-xl border-2 border-[var(--color-border)] p-8 flex flex-col justify-between">
                    <div>
                      <div className="w-16 h-1 bg-[var(--color-primary)] mb-6"></div>
                      <h3 className="text-2xl text-[var(--color-text)] mb-4">The Grynd Playbook</h3>
                      <p className="text-[var(--color-text-secondary)]">
                        Your Essential Guide to Data-Driven Growth
                      </p>
                    </div>
                    <div className="space-y-2">
                      <div className="h-2 bg-[var(--color-border)] rounded w-full"></div>
                      <div className="h-2 bg-[var(--color-border)] rounded w-4/5"></div>
                      <div className="h-2 bg-[var(--color-border)] rounded w-3/5"></div>
                    </div>
                  </div>
                </div>
                {/* Shadow layers for 3D effect */}
                <div className="absolute inset-0 bg-white rounded-2xl shadow-xl transform rotate-1 -z-10 opacity-50"></div>
                <div className="absolute inset-0 bg-white rounded-2xl shadow-lg transform -rotate-1 -z-20 opacity-30"></div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 5: GRYND MANIFESTO / WHO WE ARE */}
      <section id="about" className="section-padding bg-[var(--color-bg-alt)]">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto mb-20"
          >
            <h2 className="mb-6">Who We Are</h2>
            <p className="lead-text">
              Built on the belief that every startup deserves a growth partner obsessed with real results, not vanity metrics.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-white rounded-2xl p-8 border border-[var(--color-border)] shadow-sm"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-primary-light)] flex items-center justify-center mb-6">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <h3 className="mb-4">Grynd Smarter, Grow Faster</h3>
              <p className="text-[var(--color-text-secondary)]">
                Your embedded growth partner for SaaS and e-commerce, combining industry expertise with experimentation and automation to engineer predictable, sustainable growth.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-white rounded-2xl p-8 border border-[var(--color-border)] shadow-sm"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-primary-light)] flex items-center justify-center mb-6">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <h3 className="mb-4">Our Why</h3>
              <p className="text-[var(--color-text-secondary)]">
                Born from the belief that African and global tech startups deserve marketing partners obsessed with conversions, retention, and scalable systems—not vanity metrics.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-white rounded-2xl p-8 border border-[var(--color-border)] shadow-sm"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-primary-light)] flex items-center justify-center mb-6">
                <Target className="w-6 h-6 text-white" />
              </div>
              <h3 className="mb-4">Our Mission</h3>
              <p className="text-[var(--color-text-secondary)]">
                Help ambitious startups grow intentionally using data analysis, automation, and experimentation.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="bg-white rounded-2xl p-8 border border-[var(--color-border)] shadow-sm"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-primary-light)] flex items-center justify-center mb-6">
                <Eye className="w-6 h-6 text-white" />
              </div>
              <h3 className="mb-4">Our Vision</h3>
              <p className="text-[var(--color-text-secondary)]">
                Connect founders with specialists who live and breathe their product.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="bg-white rounded-2xl p-8 border border-[var(--color-border)] shadow-sm md:col-span-2"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-primary-light)] flex items-center justify-center mb-6">
                <BarChart3 className="w-6 h-6 text-white" />
              </div>
              <h3 className="mb-4">Why Work With Grynd</h3>
              <p className="text-[var(--color-text-secondary)]">
                Decades of fintech, healthtech, e-commerce, and SaaS experience. Engineered campaigns that streamline funnels, boost retention, automate loops, and drive efficient, measurable scale.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 6: MEET THE FOUNDERS */}
      <section className="section-padding">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <h2 className="mb-6">Meet the Founders</h2>
            <p className="lead-text">
              Led by Yomi & Nonso, combining decades of expertise in growth marketing, product strategy, and startup scaling.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="group"
            >
              <div className="relative rounded-3xl overflow-hidden mb-6 shadow-xl border border-[var(--color-border)]">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1613695357101-af6c898bb2aa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwZW50cmVwcmVuZXVyJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzY0MzI0MDA2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Yomi - Co-founder of Grynd Digital"
                  className="w-full aspect-[4/5] object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              <h3 className="mb-2">Yomi</h3>
              <p className="text-[var(--color-primary)] font-semibold mb-3">Co-Founder & Growth Strategist</p>
              <p className="text-[var(--color-text-secondary)]">
                Expert in data-driven acquisition, retention engineering, and building scalable growth systems for SaaS and e-commerce.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="group"
            >
              <div className="relative rounded-3xl overflow-hidden mb-6 shadow-xl border border-[var(--color-border)]">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1758691737543-09a1b2b715fa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB0ZWFtJTIwbWVldGluZ3xlbnwxfHx8fDE3NjQzMjEwNDN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Nonso - Co-founder of Grynd Digital"
                  className="w-full aspect-[4/5] object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              <h3 className="mb-2">Nonso</h3>
              <p className="text-[var(--color-primary)] font-semibold mb-3">Co-Founder & Marketing Automation Lead</p>
              <p className="text-[var(--color-text-secondary)]">
                Specializes in marketing automation, channel optimization, and experimentation frameworks that drive predictable growth.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 7: CTA SECTION - MAP YOUR PATH */}
      <section className="section-padding bg-gradient-to-br from-[var(--color-bg-alt)] to-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-1/2 left-1/4 w-64 h-64 bg-[var(--color-accent-glow)] rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-[var(--color-accent-glow)] rounded-full blur-3xl"></div>
        </div>

        <div className="container relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h2 className="mb-6">Map Your Path to a Conversion-Ready MVP</h2>
            <p className="lead-text mb-10">
              Transform your vision into a market-tested digital experience through data-backed design, marketing, growth loops, and rapid experimentation.
            </p>
            
            <div className="flex flex-wrap justify-center gap-4">
              <button className="btn-primary flex items-center gap-2 text-lg px-10 py-5">
                <Calendar className="w-5 h-5" />
                Request a Call
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>

            {/* Trust Indicators */}
            <div className="mt-16 pt-12 border-t border-[var(--color-border)]">
              <p className="text-sm text-[var(--color-text-muted)] mb-6 uppercase tracking-wider">Trusted by ambitious startups worldwide</p>
              <div className="flex flex-wrap justify-center items-center gap-12 opacity-50">
                <div className="text-2xl font-bold">SaaS Co.</div>
                <div className="text-2xl font-bold">E-Shop</div>
                <div className="text-2xl font-bold">TechFlow</div>
                <div className="text-2xl font-bold">GrowthLab</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SECTION 8: HOW WE DO THINGS (PROCESS) */}
      <section id="process" className="section-padding">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto mb-20"
          >
            <h2 className="mb-6">How We Do Things</h2>
            <p className="lead-text">
              A proven, systematic approach to engineering sustainable growth for your startup.
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto space-y-8">
            <ProcessStep
              number="01"
              title="Discover & Align"
              description="Deep dive into your business model, target audience, current metrics, and growth goals. We align on success criteria and establish baseline KPIs."
              index={0}
            />
            <ProcessStep
              number="02"
              title="Brief & Blueprint"
              description="Develop a comprehensive growth strategy blueprint with channel prioritization, experiment roadmap, and resource allocation plan."
              index={1}
            />
            <ProcessStep
              number="03"
              title="Strategy & Execution"
              description="Launch rapid experiments across prioritized channels. Test messaging, creative, audiences, and offers. Iterate based on data, not assumptions."
              index={2}
            />
            <ProcessStep
              number="04"
              title="Optimize & Scale"
              description="Double down on winning channels. Optimize CAC, improve conversion funnels, and build retention loops. Scale what works, cut what doesn't."
              index={3}
            />
            <ProcessStep
              number="05"
              title="Enable & Partner"
              description="Transfer knowledge, build internal capabilities, and establish sustainable systems. We become your long-term growth co-pilot."
              index={4}
            />
          </div>

          {/* Process Visual */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-20 rounded-3xl overflow-hidden shadow-2xl border border-[var(--color-border)]"
          >
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1758520145140-c2dd8e78fc02?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHN0cmF0ZWd5JTIwd29ya3NwYWNlfGVufDF8fHx8MTc2NDMzMDM1MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Strategic planning and execution workspace"
              className="w-full h-auto"
            />
          </motion.div>
        </div>
      </section>

      {/* SECTION 9: OUR MINDSET */}
      <section className="section-padding bg-[var(--color-bg-alt)]">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <h2 className="mb-6">Our Mindset</h2>
            <p className="lead-text">
              The values and principles that guide everything we do.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            <MindsetCard
              icon={Heart}
              title="Passion"
              description="We're genuinely invested in your success. Your wins are our wins, and we approach every challenge with enthusiasm and commitment."
              index={0}
            />
            <MindsetCard
              icon={Target}
              title="Result-Oriented"
              description="Metrics matter. We focus relentlessly on outcomes that move the needle: CAC, LTV, retention, revenue."
              index={1}
            />
            <MindsetCard
              icon={TrendingUp}
              title="Consistency"
              description="Sustainable growth requires discipline. We show up, execute systematically, and build compounding results."
              index={2}
            />
            <MindsetCard
              icon={Brain}
              title="Logic & Pragmatism"
              description="Data drives decisions. We test hypotheses, learn quickly, and optimize based on evidence, not ego."
              index={3}
            />
            <MindsetCard
              icon={Users}
              title="User-Centered"
              description="Everything starts with understanding your customer. Deep empathy for user needs informs every strategy."
              index={4}
            />
            <MindsetCard
              icon={Zap}
              title="Speed & Agility"
              description="Markets move fast. We experiment rapidly, iterate quickly, and adapt strategies based on real-world feedback."
              index={5}
            />
          </div>
        </div>
      </section>

      {/* SECTION 10: FOOTER */}
      <footer className="bg-[var(--color-text)] text-white pt-20 pb-10">
        <div className="container-wide">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            {/* Brand Column */}
            <div className="lg:col-span-1">
              <div className="text-2xl font-bold mb-4">
                <span className="bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-light)] bg-clip-text text-transparent">
                  Grynd Digital
                </span>
              </div>
              <p className="text-white/70 mb-6">
                Your trusted growth partner for data-driven marketing and sustainable scale.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors" aria-label="LinkedIn">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors" aria-label="Twitter">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors" aria-label="Instagram">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                </a>
              </div>
            </div>

            {/* Services */}
            <div>
              <h4 className="font-semibold mb-4 text-white">Services</h4>
              <ul className="space-y-3 text-white/70">
                <li><a href="#" className="hover:text-white transition-colors">Market Feasibility Reports</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Channel Exploration</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Growth Marketing Suite</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Growth Partnership</a></li>
              </ul>
            </div>

            {/* Company */}
            <div>
              <h4 className="font-semibold mb-4 text-white">Company</h4>
              <ul className="space-y-3 text-white/70">
                <li><a href="#about" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#process" className="hover:text-white transition-colors">Our Process</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Case Studies</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-semibold mb-4 text-white">Get in Touch</h4>
              <ul className="space-y-3 text-white/70">
                <li><a href="mailto:hello@grynddigital.com" className="hover:text-white transition-colors">hello@grynddigital.com</a></li>
                <li className="pt-4">
                  <button className="btn-primary w-full justify-center">
                    Request a Call
                  </button>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-8 border-t border-white/10">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/50">
              <p>© 2025 Grynd Digital. All rights reserved.</p>
              <div className="flex gap-6">
                <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
