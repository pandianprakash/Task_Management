import React, { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  CheckSquare,
  Users,
  BarChart3,
  Calendar,
  Bell,
  Shield,
  ArrowRight,
  Play,
  Star,
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
  Sparkles,
  LayoutGrid,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

// --- Helpers ---
const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: 0.08 * i, duration: 0.6, ease: [0.22, 1, 0.36, 1] } }),
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.96 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
  exit: { opacity: 0, scale: 0.98, transition: { duration: 0.25 } },
};

const shimmerBorder =
  "relative rounded-2xl p-[1px] overflow-hidden before:absolute before:inset-[-200%] before:animate-[spin_6s_linear_infinite] before:bg-[conic-gradient(from_90deg,theme(colors.purple.400),theme(colors.indigo.400),transparent_30%)]";

// --- Data ---
const TESTIMONIALS = [
  {
    name: "Sarah Johnson",
    role: "Project Manager",
    content:
      "TaskFlow transformed how our team collaborates. We've seen a forty percent uptick in productivity since switching.",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
  },
  {
    name: "Michael Chen",
    role: "Software Lead",
    content:
      "The intuitive interface and powerful features make TaskFlow perfect for our dev workflow.",
    avatar:
      "https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
  },
  {
    name: "Elena Rodriguez",
    role: "Marketing Director",
    content:
      "I love how TaskFlow keeps campaigns organized. Calendar + timeline is a game‑changer!",
    avatar:
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
  },
];

const FEATURES = [
  {
    icon: CheckSquare,
    title: "Task Management",
    desc: "Create, assign, and track tasks with drag‑and‑drop simplicity.",
  },
  { icon: Users, title: "Team Collaboration", desc: "Real‑time updates, comments, mentions, and file sharing." },
  { icon: BarChart3, title: "Progress Tracking", desc: "Visualize progress with reports and burn‑downs." },
  { icon: Calendar, title: "Smart Scheduling", desc: "Plan with calendar, timeline, and capacity views." },
  { icon: Bell, title: "Smart Notifications", desc: "Only the alerts that matter—right when they matter." },
  { icon: Shield, title: "Secure Data", desc: "Enterprise‑grade security and role‑based access." },
];

const PLANS = [
  {
    name: "Starter",
    price: "Free",
    blurb: "Great for personal projects",
    perks: ["Unlimited tasks", "Basic analytics", "1 workspace"],
    cta: "Start Free",
    highlight: false,
  },
  {
    name: "Team",
    price: "$12",
    suffix: "/user/mo",
    blurb: "Best for small teams",
    perks: ["Everything in Starter", "Team dashboards", "Advanced roles"],
    cta: "Try Team",
    highlight: true,
  },
  {
    name: "Business",
    price: "$24",
    suffix: "/user/mo",
    blurb: "For growing orgs",
    perks: ["SAML/SSO", "Priority support", "Unlimited workspaces"],
    cta: "Go Business",
    highlight: false,
  },
];

const Mainpage = () => {
  const [current, setCurrent] = useState(0);
  const [open, setOpen] = useState(false); // mobile menu
  const [showDemo, setShowDemo] = useState(false);
  const [pause, setPause] = useState(false);
  const autoplayRef = useRef(null);

  // Autoplay testimonials
  useEffect(() => {
    if (pause) return;
    autoplayRef.current = setInterval(() => {
      setCurrent((p) => (p + 1) % TESTIMONIALS.length);
    }, 5000);
    return () => clearInterval(autoplayRef.current);
  }, [pause]);

  // Derived for dots
  const dots = useMemo(() => Array.from({ length: TESTIMONIALS.length }), []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 text-gray-900">
      {/* Decorative BG */}
      <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-24 -left-24 h-[28rem] w-[28rem] rounded-full blur-3xl opacity-40 bg-purple-300/40" />
        <div className="absolute -bottom-24 -right-24 h-[28rem] w-[28rem] rounded-full blur-3xl opacity-40 bg-indigo-300/40" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-purple-300/60 to-transparent" />
      </div>

      {/* Nav */}
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-white/70 border-b border-gray-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 group">
            <span className="grid place-items-center h-9 w-9 rounded-xl bg-gradient-to-br from-purple-600 to-indigo-600 text-white shadow-lg shadow-purple-500/20">
              <LayoutGrid size={18} />
            </span>
            <span className="text-xl font-black tracking-tight">
              <span className="bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">Task</span>
              Flow
            </span>
          </Link>
          <div className="hidden md:flex items-center gap-8 text-sm">
            <a href="#features" className="hover:text-purple-600 transition-colors">Features</a>
            <a href="#testimonials" className="hover:text-purple-600 transition-colors">Testimonials</a>
          </div>
          <div className="hidden md:flex items-center gap-3">
            <Link to="/login" className="px-4 py-2 rounded-lg hover:bg-purple-100 transition text-sm">Sign In</Link>
            <Link
              to="/register"
              className="inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold text-white bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 shadow-md shadow-purple-500/25"
            >
              Get Started <ArrowRight size={16} />
            </Link>
          </div>

          {/* Mobile trigger */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-purple-100"
            onClick={() => setOpen((s) => !s)}
            aria-label="Toggle Menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
        <AnimatePresence>
          {open && (
            <motion.div
              {...scaleIn}
              className="md:hidden border-t border-gray-200 bg-white px-4 py-4 space-y-2"
            >
              {[
                { href: "#features", label: "Features" },
                { href: "#testimonials", label: "Testimonials" },
              ].map((i) => (
                <a key={i.href} href={i.href} className="block rounded-lg px-2 py-2 hover:bg-gray-50">
                  {i.label}
                </a>
              ))}
              <div className="pt-2 flex gap-2">
                <Link to="/login" className="flex-1 rounded-lg border px-3 py-2 text-center">Sign In</Link>
                <Link
                  to="/register"
                  className="flex-1 rounded-lg bg-gradient-to-r from-purple-600 to-indigo-600 px-3 py-2 text-center font-semibold text-white"
                >
                  Get Started
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Hero */}
      <section className="px-4 sm:px-6 lg:px-8 pt-16 md:pt-24">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <motion.h1
              className="text-4xl md:text-6xl font-black tracking-tight leading-tight"
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.6 }}
              variants={fadeUp}
            >
              Organize Your Work,{' '}
              <span className="bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
                Simplify Your Life
              </span>
            </motion.h1>
            <motion.p
              className="mt-5 text-lg md:text-xl text-gray-600"
              initial="hidden"
              whileInView="show"
              custom={1}
              viewport={{ once: true }}
              variants={fadeUp}
            >
              TaskFlow helps teams track, manage, and complete their work. Stay organized, hit deadlines, and boost productivity.
            </motion.p>
            <motion.div
              className="mt-8 flex flex-col sm:flex-row gap-3"
              initial="hidden"
              whileInView="show"
              custom={2}
              viewport={{ once: true }}
              variants={fadeUp}
            >
              <Link
                to="/register"
                className={`${shimmerBorder} group inline-flex items-center rounded-2xl`}
              >
                <span className="relative z-10 inline-flex items-center gap-2 rounded-2xl bg-white px-6 py-3 font-semibold shadow-sm group-hover:shadow transition">
                  Get Started Free <ArrowRight size={18} className="transition group-hover:translate-x-0.5" />
                </span>
              </Link>
              <button
                onClick={() => setShowDemo(true)}
                className="inline-flex items-center gap-2 rounded-2xl border border-gray-200 bg-white px-6 py-3 font-semibold hover:bg-gray-50"
              >
                <Play size={18} className="text-purple-600" /> Watch Demo
              </button>
            </motion.div>

            {/* Trust bar */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              viewport={{ once: true }}
              className="mt-10 flex items-center gap-6 text-sm text-gray-500"
            >
              <Sparkles className="text-yellow-500" size={18} />
              <span>Trusted by 5,000+ teams worldwide</span>
              <span className="hidden sm:inline" aria-hidden>•</span>
              <span className="hidden sm:inline">No credit card required</span>
            </motion.div>
          </div>

          {/* Hero Visual */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className={`${shimmerBorder}`}>
              <div className="relative rounded-2xl bg-white">
                <motion.img
                  whileHover={{ rotateX: 2, rotateY: -3, scale: 1.01 }}
                  transition={{ type: "spring", stiffness: 250, damping: 18 }}
                  src="https://images.unsplash.com/photo-1611224923853-80b023f02d71?auto=format&fit=crop&w=2330&q=80"
                  alt="TaskFlow Dashboard"
                  className="w-full h-auto rounded-2xl"
                />
                <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-black/10" />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="px-4 sm:px-6 lg:px-8 py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-extrabold">
              Powerful Features
            </motion.h2>
            <motion.p variants={fadeUp} custom={1} className="mt-3 text-lg text-gray-600">
              Everything you need to manage work, collaborate, and deliver on time.
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {FEATURES.map((f, i) => (
              <motion.div
                key={f.title}
                className="group rounded-2xl border border-gray-200 bg-gradient-to-b from-white to-gray-50 p-6 shadow-sm hover:shadow-md"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06, duration: 0.5 }}
                whileHover={{ y: -4 }}
              >
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-purple-100 text-purple-600">
                  <f.icon className="h-7 w-7" />
                </div>
                <h3 className="text-xl font-semibold">{f.title}</h3>
                <p className="mt-2 text-gray-600">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="px-4 sm:px-6 lg:px-8 py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-extrabold">Loved by Teams Worldwide</h2>
            <p className="mt-3 text-lg text-gray-600">Join thousands streamlining their workflow with TaskFlow.</p>
          </div>

          <div
            onMouseEnter={() => setPause(true)}
            onMouseLeave={() => setPause(false)}
            className="relative mx-auto max-w-4xl"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35 }}
                className="rounded-2xl border border-gray-200 bg-white p-8 shadow-lg"
              >
                <div className="flex items-start gap-4">
                  <img
                    src={TESTIMONIALS[current].avatar}
                    alt={TESTIMONIALS[current].name}
                    className="h-14 w-14 rounded-full object-cover"
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-3">
                      <h4 className="text-lg font-semibold">{TESTIMONIALS[current].name}</h4>
                      <span className="text-purple-600">{TESTIMONIALS[current].role}</span>
                    </div>
                    <div className="mt-1 flex text-yellow-400">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="h-5 w-5 fill-current" />
                      ))}
                    </div>
                  </div>
                </div>
                <p className="mt-6 text-lg text-gray-700">“{TESTIMONIALS[current].content}”</p>
              </motion.div>
            </AnimatePresence>

            {/* Controls */}
            <div className="mt-6 flex justify-center gap-3">
              <button
                onClick={() => setCurrent((p) => (p - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)}
                className="rounded-full bg-white p-2 shadow hover:shadow-md border border-gray-200"
                aria-label="Previous"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                onClick={() => setCurrent((p) => (p + 1) % TESTIMONIALS.length)}
                className="rounded-full bg-white p-2 shadow hover:shadow-md border border-gray-200"
                aria-label="Next"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            {/* Dots */}
            <div className="mt-5 flex justify-center gap-2">
              {dots.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  aria-label={`Go to testimonial ${i + 1}`}
                  className={`h-2.5 w-2.5 rounded-full transition ${
                    current === i ? "bg-purple-600" : "bg-gray-300 hover:bg-gray-400"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>


      {/* CTA */}
      <section className="px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className={`${shimmerBorder} max-w-7xl mx-auto`}>
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-700">
            <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(circle at 20% 20%, white 1px, transparent 1px)", backgroundSize: "24px 24px" }} />
            <div className="relative z-10 px-6 md:px-10 py-12 text-center text-white">
              <h2 className="text-3xl md:text-4xl font-extrabold">Ready to boost your team's productivity?</h2>
              <p className="mt-3 text-purple-100 text-lg">Join thousands of teams who use TaskFlow to get work done efficiently.</p>
              <div className="mt-8">
                <Link
                  to="/register"
                  className="inline-flex items-center gap-2 rounded-2xl bg-white px-6 py-3 font-semibold text-purple-700 shadow hover:bg-gray-50"
                >
                  Get Started Free <ArrowRight size={18} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-950 text-gray-400 px-4 sm:px-6 lg:px-8 py-14">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="text-xl font-black text-white">TaskFlow</div>
            <p className="mt-3 max-w-sm">The modern task management platform for productive teams.</p>
            <div className="mt-5 h-px w-24 bg-gradient-to-r from-gray-700 to-transparent" />
          </div>
          <div>
            <h3 className="text-white font-semibold">Product</h3>
            <ul className="mt-3 space-y-2">
              <li><a href="#features" className="hover:text-purple-700">Features</a></li>
              <li><a href="#pricing" className="hover:text-purple-700">Pricing</a></li>
              <li><a href="#" className="hover:text-purple-700">Templates</a></li>
              <li><a href="#" className="hover:text-purple-700">Changelog</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-white font-semibold">Company</h3>
            <ul className="mt-3 space-y-2">
              <li><a href="#" className="hover:text-purple-700">About</a></li>
              <li><a href="#" className="hover:text-purple-700">Blog</a></li>
              <li><a href="#" className="hover:text-purple-700">Careers</a></li>
              <li><a href="#" className="hover:text-purple-700">Contact</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-white font-semibold">Support</h3>
            <ul className="mt-3 space-y-2">
              <li><a href="#" className="hover:text-purple-700">Help Center</a></li>
              <li><a href="#" className="hover:text-purple-700">API Docs</a></li>
              <li><a href="#" className="hover:text-purple-700">Community</a></li>
              <li><a href="#" className="hover:text-purple-700">Privacy Policy</a></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-10 border-t border-gray-800 pt-6 text-sm text-center">
          <p>© {new Date().getFullYear()} TaskFlow. All rights reserved.</p>
        </div>
      </footer>

      {/* Demo Modal */}
      <AnimatePresence>
        {showDemo && (
          <motion.div
            className="fixed inset-0 z-[60] grid place-items-center bg-black/60 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowDemo(false)}
          >
            <motion.div
              onClick={(e) => e.stopPropagation()}
              initial={{ y: 16, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 16, opacity: 0 }}
              transition={{ type: "spring", stiffness: 220, damping: 22 }}
              className="w-full max-w-3xl overflow-hidden rounded-2xl bg-white"
            >
              <div className="flex items-center justify-between border-b px-4 py-3">
                <h3 className="font-semibold">Quick Demo</h3>
                <button onClick={() => setShowDemo(false)} className="rounded-lg p-2 hover:bg-purple-100">
                  <X size={18} />
                </button>
              </div>
              <div className="aspect-video w-full">
                <iframe
                  src="https://www.youtube.com/embed/dQw4w9WgXcQ?rel=0"
                  title="TaskFlow Demo"
                  className="h-full w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Mainpage;
