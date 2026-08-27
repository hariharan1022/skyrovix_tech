import { motion } from 'framer-motion';
import {
  Globe, Monitor, Server, Smartphone, Palette, Cloud,
  ShoppingCart, Search, ArrowUpRight, Check, Clock,
  Zap, Code2, GitBranch, Rocket, MessageSquare, PenLine, ShieldCheck, Sparkles
} from 'lucide-react';
import { 
  SiReact, 
  SiNextdotjs, 
  SiTypescript, 
  SiNodedotjs, 
  SiTailwindcss, 
  SiFramer, 
  SiPostgresql, 
  SiMongodb, 
  SiDocker, 
  SiFigma, 
  SiGithubactions,
  SiVite
} from 'react-icons/si';
import { FaAws } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import Services from '../components/Services';

/* ─── FULL SERVICES DATA ────────────────────────────── */
const fullServices = [
  {
    icon: <Globe size={26} />,
    title: 'Web Development',
    tagline: 'Full-stack, production-grade applications',
    description:
      'We build blazing-fast, SEO-ready websites with React 19, Next.js 15, and modern backend stacks engineered for high scalability.',
    features: ['Custom React / Next.js architecture', 'REST & GraphQL APIs', 'Database design (MongoDB/PostgreSQL)', 'Authentication & OAuth security', 'Automated CI/CD deployment'],
    stack: ['React 19', 'Next.js 15', 'Node.js', 'MongoDB'],
    delivery: '5–10 days',
    accent: 'from-blue-600 to-indigo-600',
    badge: 'Most Requested',
    badgeColor: 'bg-blue-50 text-blue-700 border-blue-200/80',
  },
  {
    icon: <Monitor size={26} />,
    title: 'Frontend Architecture',
    tagline: 'Pixel-perfect, 60fps micro-interactions',
    description:
      'We craft interactive, accessible, and highly performant UIs using TypeScript and Tailwind CSS v4. Animated, responsive, and cross-browser verified.',
    features: ['TypeScript + Tailwind CSS v4', 'Framer Motion 60fps animations', 'Custom component libraries', 'Cross-browser testing', 'WCAG Accessibility standards'],
    stack: ['TypeScript', 'Tailwind v4', 'Framer Motion', 'Vite'],
    delivery: '3–7 days',
    accent: 'from-purple-600 to-pink-600',
    badge: null,
    badgeColor: '',
  },
  {
    icon: <Server size={26} />,
    title: 'Backend Systems & APIs',
    tagline: 'Scalable, secure server infrastructure',
    description:
      'Robust REST & GraphQL APIs, microservices architecture, and database management. Designed to handle traffic spikes with zero downtime.',
    features: ['Node.js & Express REST APIs', 'Database indexing & query optimization', 'JWT Auth & Rate limiting', 'Security sanitization layers', 'Automated integration tests'],
    stack: ['Node.js', 'Express', 'PostgreSQL', 'Redis'],
    delivery: '5–12 days',
    accent: 'from-pink-600 to-rose-600',
    badge: null,
    badgeColor: '',
  },
  {
    icon: <Smartphone size={26} />,
    title: 'Responsive & Mobile UX',
    tagline: 'Flawless performance on every screen',
    description:
      'Mobile-first methodology with thorough QA across iOS, Android, tablets, and desktop resolutions ensuring consistent user experience.',
    features: ['Mobile-first responsive design', 'Breakpoint-perfect layouts', 'Touch gesture interaction', 'Cross-device browser QA', 'Performance score optimization'],
    stack: ['CSS Grid', 'Tailwind', 'Chrome DevTools'],
    delivery: '2–5 days',
    accent: 'from-cyan-600 to-blue-600',
    badge: null,
    badgeColor: '',
  },
  {
    icon: <ShoppingCart size={26} />,
    title: 'E-Commerce Solutions',
    tagline: 'High-conversion digital storefronts',
    description:
      'From product catalogues to custom checkout flows, Etsy/eBay integrations, and automated inventory sync built for revenue growth.',
    features: ['Stripe & Razorpay payment checkouts', 'Product & cart management', 'Admin control dashboard', 'Order tracking system', 'Automated email receipts'],
    stack: ['React', 'Node.js', 'Stripe', 'MongoDB'],
    delivery: '10–18 days',
    accent: 'from-emerald-600 to-teal-600',
    badge: 'Popular',
    badgeColor: 'bg-emerald-50 text-emerald-700 border-emerald-200/80',
  },
  {
    icon: <Palette size={26} />,
    title: 'UI/UX Design Systems',
    tagline: 'Cinematic interfaces that build trust',
    description:
      "Visual brand identity and Figma UI design systems tailored to user psychology, conversion optimization, and visual excellence.",
    features: ['Figma design systems & tokens', 'User journey mapping & UX flows', 'Interactive wireframes & prototypes', 'Brand style guide documentation', 'Developer-ready design handoffs'],
    stack: ['Figma', 'FigJam', 'Framer', 'Adobe CC'],
    delivery: '3–8 days',
    accent: 'from-amber-600 to-orange-600',
    badge: null,
    badgeColor: '',
  },
  {
    icon: <Search size={26} />,
    title: 'Technical SEO & Speed',
    tagline: 'Rank higher, load in milliseconds',
    description:
      'Technical SEO audits, Core Web Vitals optimization, and structured schema markup to maximize search ranking and conversion rates.',
    features: ['Technical SEO audit & fix', 'Core Web Vitals (LCP/CLS/FID)', 'Meta & JSON-LD schema markup', 'Sitemap & robots.txt generation', 'Google Search Console optimization'],
    stack: ['Lighthouse', 'Search Console', 'Ahrefs', 'Next.js'],
    delivery: '2–4 days',
    accent: 'from-rose-600 to-red-600',
    badge: null,
    badgeColor: '',
  },
  {
    icon: <Cloud size={26} />,
    title: 'Cloud & DevOps Deployment',
    tagline: 'Zero-downtime automated pipelines',
    description:
      'We manage cloud hosting, GitHub Actions CI/CD pipelines, custom SSL certificates, and DNS settings so your product is secure online.',
    features: ['Vercel / AWS / Netlify hosting', 'GitHub Actions automated CI/CD', 'Custom domain & SSL configuration', 'Environment variable security', '24/7 Uptime monitoring'],
    stack: ['Vercel', 'AWS', 'GitHub Actions', 'Docker'],
    delivery: '1–3 days',
    accent: 'from-violet-600 to-purple-600',
    badge: null,
    badgeColor: '',
  },
];

/* ─── PROCESS STEPS ───────────────────────────────────── */
const processSteps = [
  { step: '01', title: 'Discovery & Scope', desc: 'We align on your project goals, technical requirements, and target user experience during an initial consultation.', icon: <MessageSquare size={20} /> },
  { step: '02', title: 'Architecture & Design', desc: 'We build UI wireframes, design systems, and select optimal tech stack architecture for your build.', icon: <PenLine size={20} /> },
  { step: '03', title: 'Agile Engineering', desc: 'Clean, modular development with daily progress milestones and continuous code commits.', icon: <Code2 size={20} /> },
  { step: '04', title: 'QA & Testing', desc: 'Rigorous performance audits, cross-browser compatibility checks, and security sanitization.', icon: <ShieldCheck size={20} /> },
  { step: '05', title: 'Production Launch', desc: 'Zero-downtime deployment to Vercel/AWS with custom domain routing and SSL setup.', icon: <Rocket size={20} /> },
  { step: '06', title: 'Growth & Optimization', desc: 'Ongoing maintenance, feature enhancements, and continuous speed improvements after launch.', icon: <GitBranch size={20} /> },
];

/* ─── TECH STACK CHIPS ────────────────────────────────── */
const techStack = [
  { name: 'React 19', icon: <SiReact className="text-cyan-500 text-lg" /> },
  { name: 'Next.js 15', icon: <SiNextdotjs className="text-slate-900 text-lg" /> },
  { name: 'TypeScript', icon: <SiTypescript className="text-blue-600 text-lg" /> },
  { name: 'Node.js', icon: <SiNodedotjs className="text-emerald-600 text-lg" /> },
  { name: 'Tailwind v4', icon: <SiTailwindcss className="text-cyan-600 text-lg" /> },
  { name: 'Framer Motion', icon: <SiFramer className="text-purple-600 text-lg" /> },
  { name: 'PostgreSQL', icon: <SiPostgresql className="text-blue-600 text-lg" /> },
  { name: 'MongoDB', icon: <SiMongodb className="text-emerald-500 text-lg" /> },
  { name: 'Docker', icon: <SiDocker className="text-blue-500 text-lg" /> },
  { name: 'Figma', icon: <SiFigma className="text-rose-500 text-lg" /> },
  { name: 'GitHub Actions', icon: <SiGithubactions className="text-blue-600 text-lg" /> },
  { name: 'AWS Cloud', icon: <FaAws className="text-amber-600 text-lg" /> },
  { name: 'Vite Engine', icon: <SiVite className="text-indigo-600 text-lg" /> },
];

const ServicesPage = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white"
    >
      {/* ══ HERO BANNER ══ */}
      <section className="relative pt-28 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden bg-white">
        <div className="absolute inset-0 bg-grid-pattern opacity-50 pointer-events-none" />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-7xl mx-auto text-center relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 15 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4.5 py-2 rounded-full bg-blue-50 border border-blue-200/80 text-blue-700 text-xs font-black uppercase tracking-[0.2em] mb-6 shadow-xs"
          >
            <Zap size={14} className="text-amber-500" />
            <span>End-to-End Capabilities</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl sm:text-6xl md:text-7xl font-black font-outfit text-slate-900 leading-[1.05] tracking-tight mb-6"
          >
            Engineering <span className="text-gradient">Architectural Excellence</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ delay: 0.25, duration: 0.6 }}
            className="text-base sm:text-xl text-slate-600 max-w-3xl mx-auto font-medium leading-relaxed mb-8"
          >
            From initial prototype to production deployment — we deliver web software built with <span className="text-slate-900 font-black">uncompromising precision.</span>
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 15 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ delay: 0.35 }}
            className="flex flex-wrap items-center justify-center gap-4"
          >
            <Link 
              to="/get-started"
              className="bg-gradient-to-r from-blue-600 to-purple-600 text-white font-black text-sm sm:text-base px-8 py-4 rounded-full shadow-lg shadow-blue-600/30 hover:scale-105 transition-all flex items-center gap-2 group"
            >
              <span>Start Your Build</span>
              <ArrowUpRight size={18} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>
            
            <Link 
              to="/portfolio" 
              className="bg-white border border-slate-200 text-slate-800 font-black text-sm sm:text-base px-8 py-4 rounded-full shadow-sm hover:border-slate-300 hover:scale-105 transition-all flex items-center gap-2 group"
            >
              <Sparkles size={16} className="text-amber-500 group-hover:rotate-12 transition-transform" />
              <span>Explore Portfolio</span>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ══ MARQUEE SERVICES ══ */}
      <Services />

      {/* ══ FULL SERVICES SPECIFICATION GRID ══ */}
      <section className="py-20 bg-slate-50/70 border-t border-slate-100 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="text-center mb-16">
            <span className="px-4 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-xs font-black text-blue-700 uppercase tracking-widest inline-block mb-3">
              Comprehensive Specifications
            </span>
            <h2 className="text-3xl sm:text-5xl font-black font-outfit text-slate-900 tracking-tight mb-4">
              Everything We <span className="text-gradient">Offer</span>
            </h2>
            <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto font-medium">
              Every service is delivered as a complete, end-to-end solution with dedicated QA and deployment support.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {fullServices.map((svc, idx) => (
              <motion.div
                key={svc.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                whileHover={{ y: -8 }}
                className="bg-white rounded-3xl border border-slate-200/90 hover:border-blue-300 shadow-md hover:shadow-xl transition-all duration-500 overflow-hidden flex flex-col justify-between group p-8"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className={`w-13 h-13 rounded-2xl bg-gradient-to-tr ${svc.accent} text-white flex items-center justify-center p-3 shadow-md group-hover:scale-110 transition-transform`}>
                      {svc.icon}
                    </div>
                    {svc.badge && (
                      <span className={`text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full border ${svc.badgeColor}`}>
                        {svc.badge}
                      </span>
                    )}
                  </div>

                  <h3 className="text-xl font-black font-outfit text-slate-900 mb-1">{svc.title}</h3>
                  <p className="text-xs font-black uppercase tracking-wider text-blue-600 mb-4">{svc.tagline}</p>
                  <p className="text-slate-600 text-sm leading-relaxed font-medium mb-6">{svc.description}</p>

                  {/* Features list */}
                  <ul className="space-y-2.5 mb-6">
                    {svc.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5">
                        <div className="mt-0.5 w-4 h-4 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 border border-blue-200/80">
                          <Check size={10} strokeWidth={3} />
                        </div>
                        <span className="text-slate-700 text-xs font-bold">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <div className="flex flex-wrap gap-1.5">
                    {svc.stack.map((item) => (
                      <span key={item} className="text-[10px] font-black uppercase px-2.5 py-1 rounded-lg bg-slate-50 border border-slate-200/80 text-slate-600">
                        {item}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center gap-1 text-[10px] font-black text-slate-400 whitespace-nowrap ml-2">
                    <Clock size={12} />
                    <span>{svc.delivery}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* ══ WORKFLOW & PROCESS ══ */}
      <section className="py-20 bg-white border-t border-slate-100 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="text-center mb-16">
            <span className="px-4 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-xs font-black text-blue-700 uppercase tracking-widest inline-block mb-3">
              Transparent Engineering Workflow
            </span>
            <h2 className="text-3xl sm:text-5xl font-black font-outfit text-slate-900 tracking-tight mb-4">
              Our Development <span className="text-gradient">Process</span>
            </h2>
            <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto font-medium">
              A structured, collaborative pipeline designed to ship high-speed digital products on schedule.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {processSteps.map((step) => (
              <div
                key={step.step}
                className="bg-white border border-slate-200/90 rounded-3xl p-8 shadow-sm hover:shadow-md hover:border-blue-300 transition-all duration-300 relative group overflow-hidden"
              >
                <div className="absolute top-4 right-6 text-4xl font-black font-outfit text-slate-100 group-hover:text-blue-100 transition-colors">
                  {step.step}
                </div>
                <div className="w-11 h-11 rounded-2xl bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                  {step.icon}
                </div>
                <h3 className="text-xl font-black font-outfit text-slate-900 mb-2">{step.title}</h3>
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-medium">{step.desc}</p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ══ TECH STACK SUMMARY ══ */}
      <section className="py-16 bg-slate-50/70 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs font-black uppercase tracking-[0.2em] text-slate-400 block mb-6">
            Engineered With Industry Standard Technologies
          </span>
          <div className="flex flex-wrap justify-center gap-3">
            {techStack.map((tech) => (
              <div
                key={tech.name}
                className="flex items-center gap-2.5 px-4.5 py-2.5 rounded-2xl bg-white border border-slate-200/90 shadow-xs hover:shadow-md hover:border-blue-300 transition-all text-xs font-black text-slate-800"
              >
                <div className="p-1 rounded-lg bg-slate-50 border border-slate-100 flex items-center justify-center">
                  {tech.icon}
                </div>
                <span>{tech.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ CTA SECTION (Light Theme) ══ */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white relative overflow-hidden border-t border-slate-100">
        <div className="absolute inset-0 bg-grid-pattern opacity-50 pointer-events-none" />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-blue-700 text-xs font-black uppercase tracking-widest mb-6">
            <Rocket size={14} className="text-blue-600" />
            <span>Ready to Build?</span>
          </div>
          
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black font-outfit text-slate-900 tracking-tight leading-tight mb-6">
            Let's Build Something <span className="text-gradient">Extraordinary</span>
          </h2>
          
          <p className="text-slate-600 text-base sm:text-lg font-medium max-w-2xl mx-auto mb-10 leading-relaxed">
            Tell us about your project requirements — we'll craft a tailored architecture roadmap, timeline, and proposal.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link 
              to="/get-started"
              className="bg-gradient-to-r from-blue-600 to-purple-600 text-white font-black text-sm sm:text-base px-8 py-4 rounded-full shadow-lg shadow-blue-600/30 hover:scale-105 transition-all flex items-center gap-2 group"
            >
              <span>Start Your Build</span>
              <ArrowUpRight size={18} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>
            
            <Link 
              to="/contact"
              className="bg-white border border-slate-200 text-slate-800 font-black text-sm sm:text-base px-8 py-4 rounded-full shadow-xs hover:border-slate-300 hover:scale-105 transition-all"
            >
              Contact Engineering Team
            </Link>
          </div>
        </div>
      </section>

    </motion.div>
  );
};

export default ServicesPage;
