"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useInView, animate, AnimatePresence, type Variants } from "framer-motion";
import Hero from "@/components/ui/animated-shader-hero";
import RotatingEarth from "@/components/ui/wireframe-dotted-globe";
import { BorderRotate } from "@/components/ui/animated-gradient-border";

const GOLD = { primary: '#1a0e00', secondary: '#c8960c', accent: '#fff8dc' };
const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const fadeUp: Variants = {
  hidden:  { opacity: 0, y: 48 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};
const fadeLeft: Variants = {
  hidden:  { opacity: 0, x: -48 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: EASE } },
};
const stagger: Variants = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.12 } },
};

/* ── Counter ── */
function Counter({ prefix = "", target, suffix = "" }: { prefix?: string; target: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const ctrl = animate(0, target, { duration: 2, ease: [0.22, 1, 0.36, 1], onUpdate: (v) => setVal(Math.floor(v)) });
    return ctrl.stop;
  }, [inView, target]);
  return <span ref={ref}>{prefix}{val}{suffix}</span>;
}

/* ── Section label ── */
function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <motion.p variants={fadeUp} className="text-gold-metal text-xs font-semibold tracking-widest uppercase mb-3">
      {children}
    </motion.p>
  );
}

/* ── Sticky navbar ── */
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { label: 'Services', href: '#services' },
    { label: 'Results',  href: '#results' },
    { label: 'Process',  href: '#process' },
    { label: 'FAQ',      href: '#faq' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'py-3' : 'py-5'}`}
      style={{
        background: scrolled ? 'rgba(2,1,0,0.92)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        WebkitBackdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(200,150,12,0.12)' : 'none',
      }}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2">
          <span className="text-xl font-black text-gold-metal tracking-tight">KF</span>
          <span className="text-white/70 font-semibold tracking-widest text-xs uppercase">Media Labs</span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {links.map(({ label, href }) => (
            <a key={label} href={href} className="text-white/50 hover:text-white text-sm font-medium transition-colors duration-200 tracking-wide">
              {label}
            </a>
          ))}
        </div>

        <div className="hidden md:flex">
          <motion.a
            href="#contact"
            className="btn-gold-metal px-6 py-2.5 rounded-full font-semibold text-sm text-black"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 400, damping: 20 }}
          >
            Book a Free Call
          </motion.a>
        </div>

        <button className="md:hidden text-white/70 hover:text-white" onClick={() => setMobileOpen(!mobileOpen)}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {mobileOpen
              ? <><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></>
              : <><line x1="3" y1="8" x2="21" y2="8"/><line x1="3" y1="16" x2="21" y2="16"/></>
            }
          </svg>
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden overflow-hidden"
            style={{ background: 'rgba(2,1,0,0.97)', borderBottom: '1px solid rgba(200,150,12,0.15)' }}
          >
            <div className="px-6 py-4 flex flex-col gap-4">
              {links.map(({ label, href }) => (
                <a key={label} href={href} className="text-white/70 text-base font-medium" onClick={() => setMobileOpen(false)}>
                  {label}
                </a>
              ))}
              <a href="#contact" className="btn-gold-metal text-center px-6 py-3 rounded-full font-semibold text-sm text-black mt-2" onClick={() => setMobileOpen(false)}>
                Book a Free Call
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

/* ── Marquee strip ── */
function Marquee() {
  const items = [
    "PAID ADS", "6× ROAS", "LEAD GENERATION", "WEB DESIGN", "CRM AUTOMATION",
    "SYSTEMS", "$2M+ MANAGED", "120+ CAMPAIGNS", "ANALYTICS", "CREATIVE STRATEGY",
    "PERFORMANCE MARKETING", "GROWTH",
  ];
  const doubled = [...items, ...items];
  return (
    <div className="overflow-hidden py-4" style={{ borderTop: '1px solid rgba(200,150,12,0.12)', borderBottom: '1px solid rgba(200,150,12,0.12)' }}>
      <div className="marquee-inner flex whitespace-nowrap">
        {doubled.map((item, i) => (
          <span key={i} className="inline-flex items-center gap-3 px-5 text-xs font-bold tracking-widest uppercase" style={{ color: 'rgba(200,150,12,0.45)' }}>
            {item}
            <span style={{ color: 'rgba(200,150,12,0.2)' }}>·</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Page() {
  const [faqOpen, setFaqOpen] = useState<number | null>(null);
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  return (
    <main className="dark overflow-x-hidden">
      <Navbar />

      {/* ── Hero ── */}
      <div className="relative w-full h-screen overflow-hidden">
        <Hero
          trustBadge={{ text: "Average client hits 6× ROAS within 60 days" }}
          headline={{ line1: "We Turn Ad Spend", line2: "Into Pure Profit." }}
          subtitle="Ads, websites, and systems — built to work as one. Every dollar tracked, every lever optimized."
          buttons={{
            primary:   { text: "Get a Free Audit" },
            secondary: { text: "See How It Works" },
          }}
        />
      </div>

      {/* ── Marquee ── */}
      <Marquee />

      {/* ── Stats bar ── */}
      <section>
        <motion.div
          className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-0 text-center"
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          {[
            { prefix: "$", target: 2,   suffix: "M+", label: "Ad Spend Managed" },
            { prefix: "",  target: 6,   suffix: "×",  label: "Average ROAS" },
            { prefix: "",  target: 120, suffix: "+",  label: "Campaigns Launched" },
            { prefix: "",  target: 98,  suffix: "%",  label: "Client Retention" },
          ].map(({ prefix, target, suffix, label }) => (
            <motion.div
              key={label}
              variants={fadeUp}
              className="py-12 px-4"
              style={{ borderRight: '1px solid rgba(200,150,12,0.08)' }}
            >
              <p className="text-4xl md:text-5xl font-black text-gold-metal-animate tabular-nums">
                <Counter prefix={prefix} target={target} suffix={suffix} />
              </p>
              <p className="text-white/35 text-xs mt-2 tracking-wider uppercase">{label}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ── Services ── */}
      <section id="services" className="py-32 px-4" style={{ borderTop: '1px solid rgba(200,150,12,0.1)' }}>
        <motion.div
          className="max-w-6xl mx-auto"
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          <div className="text-center mb-20">
            <SectionLabel>What We Do</SectionLabel>
            <motion.h2 variants={fadeUp} className="text-4xl md:text-6xl font-black text-white mb-5 leading-none">
              Everything You Need.<br />
              <span className="text-gold-metal-animate">Nothing You Don&apos;t.</span>
            </motion.h2>
            <motion.p variants={fadeUp} className="text-white/40 text-lg max-w-xl mx-auto">
              Six disciplines. One system. Every service feeds growth and compounds over time.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              {
                num: "01",
                title: "Paid Advertising",
                desc: "Facebook, Google, TikTok — we engineer campaigns that return more than they cost. Precision targeting, aggressive testing, relentless optimization.",
                detail: "Meta · Google · TikTok · YouTube",
                mode: "auto-rotate" as const,
              },
              {
                num: "02",
                title: "Web Design & CRO",
                desc: "High-converting landing pages built to turn cold traffic into paying customers. Every element tested, every headline intentional.",
                detail: "Landing Pages · Full Sites · A/B Testing",
                mode: "stop-rotate-on-hover" as const,
              },
              {
                num: "03",
                title: "Lead Generation",
                desc: "Qualified leads delivered straight to your pipeline. We don't just drive traffic — we bring buyers who are ready to move.",
                detail: "Lead Funnels · Qualification · Nurturing",
                mode: "rotate-on-hover" as const,
              },
              {
                num: "04",
                title: "CRM & Automation",
                desc: "Sales pipelines, follow-up sequences, and automated systems that close deals while you sleep. Never lose a lead again.",
                detail: "GoHighLevel · HubSpot · Custom Flows",
                mode: "auto-rotate" as const,
              },
              {
                num: "05",
                title: "Analytics & Tracking",
                desc: "Full-funnel attribution. We track every click, every call, every dollar — so you always know exactly what's working.",
                detail: "GA4 · Meta Pixel · Server-Side · Dashboards",
                mode: "rotate-on-hover" as const,
              },
              {
                num: "06",
                title: "Creative Strategy",
                desc: "Ad copy, creative scripts, and visual direction built to stop the scroll. High-converting creative that cuts through the noise.",
                detail: "Copy · Creative Direction · UGC Strategy",
                mode: "stop-rotate-on-hover" as const,
              },
            ].map(({ num, title, desc, detail, mode }) => (
              <motion.div
                key={num}
                variants={fadeUp}
                whileHover={{ y: -8, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 280, damping: 22 }}
              >
                <BorderRotate animationMode={mode} animationSpeed={5} gradientColors={GOLD} backgroundColor="#080500" borderRadius={20} className="p-7 h-full cursor-pointer">
                  <div className="space-y-4">
                    <span className="text-3xl font-black text-gold-metal">{num}</span>
                    <h3 className="text-xl font-bold text-white">{title}</h3>
                    <p className="text-white/40 text-sm leading-relaxed">{desc}</p>
                    <p className="text-xs tracking-wider" style={{ color: 'rgba(200,150,12,0.5)' }}>{detail}</p>
                  </div>
                </BorderRotate>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* ── Case Studies ── */}
      <section id="results" className="py-32 px-4" style={{ borderTop: '1px solid rgba(200,150,12,0.1)' }}>
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="text-center mb-20"
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
          >
            <SectionLabel>Case Studies</SectionLabel>
            <motion.h2 variants={fadeUp} className="text-4xl md:text-6xl font-black text-white mb-5 leading-none">
              The Numbers Don&apos;t Lie.
            </motion.h2>
            <motion.p variants={fadeUp} className="text-white/40 text-lg max-w-lg mx-auto">
              Real clients. Real campaigns. Every number verified.
            </motion.p>
          </motion.div>

          <motion.div
            className="flex flex-col gap-6"
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
          >
            {[
              {
                tag: "Home Services",
                company: "Local HVAC & Plumbing Co.",
                headline: "Cost-per-lead cut nearly in half in 45 days.",
                desc: "They came in paying $74 per lead with inconsistent follow-up and no tracking. We tightened the landing page, added retargeting, and wired up CRM automation. Within 45 days CPL dropped to $38 and lead quality improved.",
                metrics: [
                  { label: "CPL Before", value: "$74" },
                  { label: "CPL After",  value: "$38" },
                  { label: "ROAS",       value: "3.1×" },
                  { label: "Timeline",   value: "45 days" },
                ],
              },
              {
                tag: "E-Commerce",
                company: "DTC Health & Wellness Brand",
                headline: "Monthly revenue up 2.5× in three months.",
                desc: "They were at $24K/month with a flat Meta campaign and no email follow-up. We restructured their ad account, launched Google Shopping, and built a post-purchase sequence. Three months in they hit $61K — a new high.",
                metrics: [
                  { label: "Monthly Rev Before", value: "$24K" },
                  { label: "Monthly Rev After",  value: "$61K" },
                  { label: "ROAS",               value: "3.8×" },
                  { label: "Timeline",           value: "3 months" },
                ],
              },
            ].map(({ tag, company, headline, desc, metrics }) => (
              <motion.div
                key={tag}
                variants={fadeLeft}
                whileHover={{ scale: 1.01 }}
                transition={{ type: "spring", stiffness: 240, damping: 22 }}
              >
                <BorderRotate animationSpeed={6} gradientColors={GOLD} backgroundColor="#060400" borderRadius={24} className="p-8 md:p-10 cursor-pointer">
                  <div className="flex flex-col lg:flex-row gap-8 items-start">
                    <div className="flex-1">
                      <span className="inline-block text-xs font-bold tracking-widest uppercase px-3 py-1 rounded-full mb-4" style={{ background: 'rgba(200,150,12,0.1)', border: '1px solid rgba(200,150,12,0.22)', color: '#c8960c' }}>
                        {tag}
                      </span>
                      <p className="text-white/30 text-sm mb-2">{company}</p>
                      <h3 className="text-2xl md:text-3xl font-black text-white mb-4 leading-tight">{headline}</h3>
                      <p className="text-white/45 leading-relaxed">{desc}</p>
                    </div>
                    <div className="grid grid-cols-2 gap-3 lg:w-72 shrink-0">
                      {metrics.map(({ label, value }) => (
                        <div key={label} className="rounded-2xl p-4 text-center" style={{ background: 'rgba(200,150,12,0.06)', border: '1px solid rgba(200,150,12,0.14)' }}>
                          <p className="text-2xl font-black text-gold-metal-animate">{value}</p>
                          <p className="text-white/30 text-xs mt-1 tracking-wide">{label}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </BorderRotate>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Why KF Media Labs ── */}
      <section className="py-32 px-4" style={{ borderTop: '1px solid rgba(200,150,12,0.1)' }}>
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="grid lg:grid-cols-2 gap-16 items-center"
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
          >
            <div>
              <SectionLabel>Why Us</SectionLabel>
              <motion.h2 variants={fadeUp} className="text-4xl md:text-6xl font-black text-white mb-6 leading-none">
                Most Agencies Sell Hours.<br />
                <span className="text-gold-metal-animate">We Sell Results.</span>
              </motion.h2>
              <motion.p variants={fadeUp} className="text-white/40 text-lg leading-relaxed">
                We don&apos;t charge a retainer and disappear. We track every dollar, report every week, and only scale what&apos;s working. If you&apos;re not growing, we&apos;re not doing our job.
              </motion.p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                {
                  icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>,
                  title: "Performance-First",
                  desc: "Every decision tied to measurable ROI. No vanity metrics, ever.",
                },
                {
                  icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>,
                  title: "Full-Stack Growth",
                  desc: "Ads + web + CRM as one engine — not three siloed vendors.",
                },
                {
                  icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,
                  title: "Live in 30 Days",
                  desc: "From audit to live campaigns in under a month. We move fast.",
                },
                {
                  icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>,
                  title: "Full Transparency",
                  desc: "Live dashboards, weekly reports. No black boxes, ever.",
                },
              ].map(({ icon, title, desc }) => (
                <motion.div
                  key={title}
                  variants={fadeUp}
                  whileHover={{ y: -6 }}
                  transition={{ type: "spring", stiffness: 300, damping: 22 }}
                  className="p-6 rounded-2xl"
                  style={{ background: 'rgba(200,150,12,0.04)', border: '1px solid rgba(200,150,12,0.12)' }}
                >
                  <div className="mb-3" style={{ color: '#c8960c' }}>{icon}</div>
                  <h4 className="font-bold text-white mb-1">{title}</h4>
                  <p className="text-white/40 text-sm leading-relaxed">{desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Process ── */}
      <section id="process" className="py-32 px-4" style={{ borderTop: '1px solid rgba(200,150,12,0.1)' }}>
        <div className="max-w-4xl mx-auto">
          <motion.div
            className="text-center mb-20"
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
          >
            <SectionLabel>How It Works</SectionLabel>
            <motion.h2 variants={fadeUp} className="text-4xl md:text-6xl font-black text-white mb-5 leading-none">
              From Zero to Profitable<br />
              <span className="text-gold-metal-animate">in 30 Days.</span>
            </motion.h2>
          </motion.div>

          <motion.div
            className="flex flex-col gap-5"
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
          >
            {[
              { step: "01", title: "Strategy & Audit", desc: "We dissect your market, competitors, and current funnel to find the fastest path to ROI. No guesswork — data first. You&apos;ll have a clear growth roadmap before we spend a single dollar." },
              { step: "02", title: "Build & Launch",   desc: "Ads live. Pages deployed. CRM wired. Everything connected, everything tracked from day one. We don't send you a deck — we send you leads." },
              { step: "03", title: "Optimize & Scale", desc: "Weekly reporting, A/B tests, budget reallocation. We double down on what's working and cut what isn't — fast. Most clients see ROAS improvement within 2 weeks of launch." },
            ].map(({ step, title, desc }) => (
              <motion.div
                key={step}
                variants={fadeLeft}
                whileHover={{ x: 6 }}
                transition={{ type: "spring", stiffness: 260, damping: 24 }}
              >
                <BorderRotate animationSpeed={6} gradientColors={GOLD} backgroundColor="#060400" borderRadius={20} className="p-8 cursor-pointer">
                  <div className="flex flex-col sm:flex-row gap-6 items-start">
                    <span className="text-5xl font-black leading-none shrink-0 text-gold-metal">{step}</span>
                    <div>
                      <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
                      <p className="text-white/40 leading-relaxed" dangerouslySetInnerHTML={{ __html: desc }} />
                    </div>
                  </div>
                </BorderRotate>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Globe ── */}
      <section className="relative py-32 px-4 overflow-hidden" style={{ borderTop: '1px solid rgba(200,150,12,0.1)' }}>
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="glow-breathe w-[700px] h-[700px] rounded-full" style={{ background: 'radial-gradient(circle, rgba(200,150,12,0.12) 0%, transparent 65%)' }} />
        </div>
        <div className="absolute inset-x-0 top-0 h-32 pointer-events-none z-10" style={{ background: 'linear-gradient(to bottom, black, transparent)' }} />
        <div className="absolute inset-x-0 bottom-0 h-32 pointer-events-none z-10" style={{ background: 'linear-gradient(to top, black, transparent)' }} />

        <div className="relative z-20 flex flex-col items-center gap-10">
          <motion.div
            className="text-center"
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
          >
            <SectionLabel>Global Reach</SectionLabel>
            <motion.h2 variants={fadeUp} className="text-4xl md:text-6xl font-black text-white mb-5 leading-none">
              We Go Where<br />
              <span className="text-gold-metal-animate">Your Customers Are.</span>
            </motion.h2>
            <motion.p variants={fadeUp} className="text-white/40 text-lg max-w-xl mx-auto">
              Campaigns across North America, Europe, and beyond — built for scale from day one.
            </motion.p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.88 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            <RotatingEarth width={700} height={560} />
          </motion.div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section style={{ borderTop: '1px solid rgba(200,150,12,0.12)', borderBottom: '1px solid rgba(200,150,12,0.12)' }} className="py-32 px-4">
        <div className="max-w-5xl mx-auto">
          <motion.div
            className="text-center mb-20"
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
          >
            <SectionLabel>Client Wins</SectionLabel>
            <motion.h2 variants={fadeUp} className="text-4xl md:text-6xl font-black text-white mb-5 leading-none">
              Straight From the<br />
              <span className="text-gold-metal-animate">People Who Scaled.</span>
            </motion.h2>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-5"
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
          >
            {[
              { quote: "KF Media took our cost-per-lead from $120 down to $34 in the first month. The systems they built run without us having to think about it.", name: "James R.", role: "Founder, Home Services Co.", metric: "−72% CPL" },
              { quote: "We tried three agencies before this. None of them could touch the ROAS we get now. Six times our ad spend back — every single month.", name: "Sarah K.", role: "E-commerce Director", metric: "6× ROAS" },
              { quote: "The website alone doubled our conversion rate. Add the ads on top and we had our best quarter ever within 60 days of working together.", name: "Marcus T.", role: "CEO, B2B SaaS", metric: "2× CVR" },
            ].map(({ quote, name, role, metric }) => (
              <motion.div
                key={name}
                variants={fadeUp}
                whileHover={{ y: -8, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 280, damping: 22 }}
              >
                <BorderRotate animationSpeed={7} gradientColors={GOLD} backgroundColor="#060400" borderRadius={20} className="p-7 h-full cursor-pointer">
                  <div className="flex flex-col gap-5 h-full">
                    <span className="inline-block text-xs font-black tracking-widest px-3 py-1 rounded-full self-start text-gold-metal-animate" style={{ background: 'rgba(200,150,12,0.08)', border: '1px solid rgba(200,150,12,0.18)' }}>
                      {metric}
                    </span>
                    <p className="text-white/60 text-sm leading-relaxed flex-1">&ldquo;{quote}&rdquo;</p>
                    <div className="pt-4" style={{ borderTop: '1px solid rgba(200,150,12,0.12)' }}>
                      <p className="text-white font-semibold text-sm">{name}</p>
                      <p className="text-white/30 text-xs">{role}</p>
                    </div>
                  </div>
                </BorderRotate>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section id="faq" className="py-32 px-4">
        <div className="max-w-3xl mx-auto">
          <motion.div
            className="text-center mb-20"
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
          >
            <SectionLabel>FAQ</SectionLabel>
            <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl font-black text-white mb-5 leading-none">
              Questions We Get<br />
              <span className="text-gold-metal-animate">All the Time.</span>
            </motion.h2>
          </motion.div>

          <motion.div
            className="flex flex-col gap-3"
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
          >
            {[
              { q: "How long until I see results?", a: "Most clients see measurable improvement — lower CPL, higher ROAS — within the first 14–30 days. Full optimization compounds over 60–90 days as we gather data and refine targeting." },
              { q: "What industries do you work with?", a: "We work primarily with home services, e-commerce, local businesses, and B2B. If you have a proven offer and you're ready to invest in paid traffic, we can scale it." },
              { q: "Do you require long-term contracts?", a: "No lock-ins. We earn your business month to month. That said, most clients stay because results compound — the longer the campaign runs, the better the data and the better the returns." },
              { q: "What's the minimum ad budget?", a: "We recommend at least $2,000/month in ad spend to generate enough data for meaningful optimization. Below that, results are limited by data volume, not strategy." },
              { q: "Do you run the ads, or just advise?", a: "We do everything — strategy, creative, setup, daily management, and weekly reporting. You get a dedicated team, not a consultant who hands you a slide deck and disappears." },
            ].map(({ q, a }, i) => (
              <motion.div key={i} variants={fadeUp}>
                <button
                  className="w-full text-left rounded-2xl p-6 transition-all duration-300"
                  style={{
                    background: faqOpen === i ? 'rgba(200,150,12,0.07)' : 'rgba(200,150,12,0.02)',
                    border: `1px solid ${faqOpen === i ? 'rgba(200,150,12,0.28)' : 'rgba(200,150,12,0.1)'}`,
                  }}
                  onClick={() => setFaqOpen(faqOpen === i ? null : i)}
                >
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-white font-semibold text-left">{q}</span>
                    <motion.span
                      animate={{ rotate: faqOpen === i ? 45 : 0 }}
                      transition={{ duration: 0.2 }}
                      className="shrink-0 text-xl font-light"
                      style={{ color: '#c8960c' }}
                    >
                      +
                    </motion.span>
                  </div>
                  <AnimatePresence>
                    {faqOpen === i && (
                      <motion.p
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden text-white/45 text-sm leading-relaxed mt-4"
                      >
                        {a}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </button>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Final CTA ── */}
      <section id="contact" className="relative py-40 px-4 text-center overflow-hidden" style={{ borderTop: '1px solid rgba(200,150,12,0.12)' }}>
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="orb-float-1 absolute top-1/4 left-1/4 w-72 h-72 rounded-full blur-[100px]" style={{ background: 'radial-gradient(circle, rgba(200,150,12,0.13) 0%, transparent 70%)' }} />
          <div className="orb-float-2 absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full blur-[120px]" style={{ background: 'radial-gradient(circle, rgba(255,215,0,0.09) 0%, transparent 70%)' }} />
          <div className="spin-slow absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full" style={{ border: '1px solid rgba(200,150,12,0.06)' }} />
          <div className="spin-slow absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full" style={{ border: '1px solid rgba(200,150,12,0.03)', animationDirection: 'reverse', animationDuration: '40s' }} />
        </div>

        <div className="relative z-10 max-w-3xl mx-auto">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
          >
            <SectionLabel>Ready to Grow?</SectionLabel>

            <h2 className="text-5xl md:text-7xl font-black text-white mb-6 leading-none">
              {["Stop", "Guessing.", "Start"].map((word, i) => (
                <motion.span
                  key={i}
                  className="inline-block mr-[0.2em]"
                  initial={{ opacity: 0, y: 40, rotateX: 20 }}
                  whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                >
                  {word}
                </motion.span>
              ))}
              <motion.span
                className="inline-block text-gold-metal-animate"
                initial={{ opacity: 0, y: 40, rotateX: 20 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              >
                Scaling.
              </motion.span>
            </h2>

            <motion.p variants={fadeUp} className="text-white/40 text-lg mb-10 max-w-xl mx-auto">
              Book a free strategy call. We&apos;ll audit your funnel, identify where money is leaking, and show you exactly how to fix it — no obligation.
            </motion.p>

            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-3 justify-center max-w-md mx-auto mb-8">
              {submitted ? (
                <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="text-gold-metal font-semibold text-lg py-3">
                  ✓ We&apos;ll be in touch soon.
                </motion.p>
              ) : (
                <>
                  <input
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="flex-1 px-5 py-3.5 rounded-full bg-white/5 text-white placeholder-white/25 text-sm outline-none transition-colors"
                    style={{ border: '1px solid rgba(200,150,12,0.2)' }}
                    onFocus={e => (e.currentTarget.style.borderColor = 'rgba(200,150,12,0.5)')}
                    onBlur={e => (e.currentTarget.style.borderColor = 'rgba(200,150,12,0.2)')}
                  />
                  <motion.button
                    className="btn-gold-metal px-7 py-3.5 rounded-full font-bold text-sm text-black shrink-0"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => { if (email) setSubmitted(true); }}
                  >
                    Get a Free Audit
                  </motion.button>
                </>
              )}
            </motion.div>

            <motion.div variants={fadeUp}>
              <motion.button
                className="pulse-ring px-10 py-4 rounded-full font-bold text-lg text-black btn-gold-metal"
                whileHover={{ scale: 1.07 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 380, damping: 22 }}
              >
                Book a Free Strategy Call
              </motion.button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="px-4 pt-16 pb-8" style={{ borderTop: '1px solid rgba(200,150,12,0.12)', background: 'rgba(0,0,0,0.5)' }}>
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="md:col-span-2">
              <div className="flex items-baseline gap-2 mb-4">
                <span className="text-2xl font-black text-gold-metal">KF</span>
                <span className="text-white/60 font-semibold tracking-widest text-sm uppercase">Media Labs</span>
              </div>
              <p className="text-white/30 text-sm leading-relaxed max-w-xs mb-5">
                Performance marketing for ambitious brands. Ads, websites, and systems that compound.
              </p>
              <a
                href="https://www.instagram.com/kf_media_labs?igsh=ejVyZ2xpbHZ1eDMx&utm_source=qr"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm transition-colors duration-200"
                style={{ color: 'rgba(200,150,12,0.55)' }}
                onMouseEnter={e => (e.currentTarget.style.color = '#c8960c')}
                onMouseLeave={e => (e.currentTarget.style.color = 'rgba(200,150,12,0.55)')}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                  <circle cx="12" cy="12" r="4"/>
                  <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none"/>
                </svg>
                @kf_media_labs
              </a>
            </div>

            <div>
              <p className="text-white/40 text-xs font-semibold tracking-widest uppercase mb-5">Services</p>
              <ul className="flex flex-col gap-3">
                {["Paid Advertising", "Web Design & CRO", "Lead Generation", "CRM & Automation", "Analytics", "Creative Strategy"].map(s => (
                  <li key={s}><a href="#services" className="text-white/30 hover:text-white/65 text-sm transition-colors duration-200">{s}</a></li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-white/40 text-xs font-semibold tracking-widest uppercase mb-5">Company</p>
              <ul className="flex flex-col gap-3">
                {[
                  { label: "Results",       href: "#results" },
                  { label: "Process",       href: "#process" },
                  { label: "FAQ",           href: "#faq" },
                  { label: "Book a Call",   href: "#contact" },
                ].map(({ label, href }) => (
                  <li key={label}><a href={href} className="text-white/30 hover:text-white/65 text-sm transition-colors duration-200">{label}</a></li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row justify-between items-center gap-3 pt-6" style={{ borderTop: '1px solid rgba(200,150,12,0.08)' }}>
            <p className="text-white/20 text-xs">© {new Date().getFullYear()} KF Media Labs · Khan Fahey Performance · All rights reserved.</p>
            <p className="text-white/15 text-xs">Performance Marketing · Growth Systems · Digital Advertising</p>
          </div>
        </div>
      </footer>

    </main>
  );
}
