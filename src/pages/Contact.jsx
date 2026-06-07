import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Link } from "lucide-react";
import { personalInfo } from "../data/portfolio";

export default function Contact() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="glass rounded-[12px] p-[4px] max-w-4xl mx-auto"
    >
      <div className="bg-white/40 dark:bg-black/20 rounded-[8px] p-6 md:p-10 flex flex-col md:flex-row gap-10">
        {/* Contact Information */}
        <div className="w-full md:w-5/12 space-y-8">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
              Get in Touch
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Open for opportunities, collaborations, or discussions regarding
              network security and software development.
            </p>
          </div>

          <div className="space-y-5">
            <a
              href={`mailto:${personalInfo.email}`}
              className="flex items-center gap-4 text-sm text-slate-700 dark:text-slate-300 hover:text-[var(--color-primary)] transition-colors group"
            >
              <div className="p-3 glass rounded-[8px] group-hover:scale-110 transition-transform">
                <Mail size={18} />
              </div>
              <span className="font-medium">{personalInfo.email}</span>
            </a>
            <div className="flex items-center gap-4 text-sm text-slate-700 dark:text-slate-300">
              <div className="p-3 glass rounded-[8px]">
                <Phone size={18} />
              </div>
              <span className="font-medium">{personalInfo.phone}</span>
            </div>
            <div className="flex items-center gap-4 text-sm text-slate-700 dark:text-slate-300">
              <div className="p-3 glass rounded-[8px]">
                <MapPin size={18} />
              </div>
              <span className="font-medium">{personalInfo.location}</span>
            </div>
            <a
              href={`https://linkedin.com/in/${personalInfo.linkedin}`}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-4 text-sm text-slate-700 dark:text-slate-300 hover:text-[var(--color-primary)] transition-colors group"
            >
              <div className="p-3 glass rounded-[8px] group-hover:scale-110 transition-transform">
                <Link size={18} />
              </div>
              <span className="font-medium">LinkedIn Profile</span>
            </a>
          </div>
        </div>

        {/* Contact Form */}
        <div className="w-full md:w-7/12">
          {/* Ganti URL action di bawah ini dengan endpoint dari Formspree atau Web3Forms milik Anda */}
          <form
            action="https://formspree.io/f/xvznkkvb"
            method="POST"
            className="space-y-5 flex flex-col h-full"
          >
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5 uppercase tracking-wider">
                Name
              </label>
              <input
                type="text"
                name="name"
                required
                className="w-full bg-white/60 dark:bg-black/40 border border-slate-200/50 dark:border-slate-700/50 rounded-[8px] px-4 py-2.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] transition-all"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5 uppercase tracking-wider">
                Email
              </label>
              <input
                type="email"
                name="email"
                required
                className="w-full bg-white/60 dark:bg-black/40 border border-slate-200/50 dark:border-slate-700/50 rounded-[8px] px-4 py-2.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] transition-all"
              />
            </div>
            <div className="flex-grow">
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5 uppercase tracking-wider">
                Message
              </label>
              <textarea
                name="message"
                rows="5"
                required
                className="w-full h-[calc(100%-1.5rem)] min-h-[120px] bg-white/60 dark:bg-black/40 border border-slate-200/50 dark:border-slate-700/50 rounded-[8px] px-4 py-2.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] resize-none transition-all"
              ></textarea>
            </div>
            <button
              type="submit"
              className="w-full pill bg-[var(--color-primary)] text-white hover:brightness-110 transition-all text-sm font-semibold shadow-md mt-2"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </motion.section>
  );
}
