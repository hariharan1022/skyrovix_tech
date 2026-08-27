import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '../lib/utils';

const faqs = [
  {
    question: "Why should I choose SKYROVIX?",
    answer: "We are an elite software architecture lab. Our core focus is delivering maximum value with enterprise code quality, 60fps glassmorphic UI, zero fluff, and direct developer support throughout your build lifecycle."
  },
  {
    question: "How long does a typical project take to launch?",
    answer: "Standard web products and client apps launch in 1-2 weeks. Complex custom SaaS architectures, multi-tenant portals, and AI integrations take 3-4 weeks depending on scope."
  },
  {
    question: "How much does a custom web build cost?",
    answer: "Our builds range from standard landing apps to custom full-stack solutions. Every project receives a fixed transparent timeline and quote after our initial architecture review."
  },
  {
    question: "What core tech stack do you utilize?",
    answer: "We specialize in React 19, Next.js 15, TypeScript, Node.js, Express, Python AI services, MongoDB, PostgreSQL, and Tailwind CSS v4."
  },
  {
    question: "Are your websites built for 100/100 SEO & PageSpeed?",
    answer: "Yes, 100% PageSpeed performance, Core Web Vitals optimization, and structured metadata schema are standard in every single product we release."
  },
  {
    question: "Why custom code instead of Wix or WordPress?",
    answer: "Custom builds give you total ownership, infinite scalability, 3x faster page loads, zero plugin security vulnerabilities, and a custom design system that outshines generic templates."
  }
];

const FAQItem = ({ question, answer, isOpen, onClick }: { question: string, answer: string, isOpen: boolean, onClick: () => void }) => {
  return (
    <div className={cn(
      "group mb-4 rounded-2xl transition-all duration-300 border overflow-hidden backdrop-blur-xl",
      isOpen ? "bg-blue-50/60 border-blue-200 shadow-md shadow-blue-500/5" : "bg-white border-slate-200/80 hover:border-slate-300"
    )}>
      <button
        onClick={onClick}
        className="w-full flex items-center justify-between p-6 text-left transition-all duration-300"
      >
        <span className={cn(
          "text-base md:text-lg font-black font-outfit transition-colors pr-6",
          isOpen ? "text-blue-700" : "text-slate-800 group-hover:text-slate-900"
        )}>
          {question}
        </span>
        <div className={cn(
          "w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-all duration-500",
          isOpen ? "bg-blue-600 text-white rotate-180" : "bg-slate-100 text-slate-500 group-hover:bg-slate-200"
        )}>
          <ChevronDown size={18} />
        </div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "circOut" }}
          >
            <div className="px-6 pb-6 text-slate-600 font-medium leading-relaxed text-sm md:text-base border-t border-blue-100/60 pt-4">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 bg-white relative overflow-hidden border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
          
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="sticky top-36"
            >
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-xs font-black text-blue-700 uppercase tracking-widest mb-6">
                <HelpCircle size={14} /> Knowledge Hub
              </div>
              <h2 className="text-3xl sm:text-5xl font-black font-outfit text-slate-900 mb-6 leading-tight">
                Frequently Asked <span className="text-gradient">Questions</span>
              </h2>
              <p className="text-base text-slate-600 mb-8 font-medium leading-relaxed">
                Got questions about our architecture process, timelines, or pricing? Here are straight answers to clear your path forward.
              </p>
              
              <div className="pt-6 border-t border-slate-100">
                <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4">Have custom requirements?</p>
                <Link to="/contact" className="inline-flex items-center gap-3 text-base font-black text-blue-600 hover:text-blue-700 hover:gap-4 transition-all">
                  Discuss with our team <ArrowRight size={18} />
                </Link>
              </div>
            </motion.div>
          </div>

          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              {faqs.map((faq, index) => (
                <FAQItem
                  key={index}
                  question={faq.question}
                  answer={faq.answer}
                  isOpen={openIndex === index}
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                />
              ))}
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default FAQ;
