import { motion } from "framer-motion";
import { Award, ShieldCheck } from "lucide-react";
import { achievements, certifications } from "../data/portfolio";

export default function Achievements() {
  return (
    <div className="space-y-8">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
          Milestones & Certifications
        </h1>
        <p className="text-slate-600 dark:text-slate-400 mt-2">
          Academic honors, competition awards, and professional validations.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Kolom Penghargaan */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="glass rounded-[12px] p-[4px]"
        >
          <div className="bg-white/40 dark:bg-black/20 rounded-[8px] p-6 h-full">
            <div className="flex items-center gap-3 mb-6 border-b border-slate-300/50 dark:border-slate-700/50 pb-4">
              <Award className="text-[var(--color-primary)]" size={24} />
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                Achievements
              </h2>
            </div>
            {/* Struktur blok murni tanpa bullet/dashes */}
            <div className="space-y-4">
              {achievements.map((item, index) => (
                <div
                  key={index}
                  className="p-4 bg-white/60 dark:bg-black/40 rounded-[8px] border border-slate-200/50 dark:border-slate-700/50"
                >
                  <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* Kolom Sertifikasi */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="glass rounded-[12px] p-[4px]"
        >
          <div className="bg-white/40 dark:bg-black/20 rounded-[8px] p-6 h-full">
            <div className="flex items-center gap-3 mb-6 border-b border-slate-300/50 dark:border-slate-700/50 pb-4">
              <ShieldCheck
                className="text-[var(--color-secondary)] dark:text-blue-400"
                size={24}
              />
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                Certifications
              </h2>
            </div>
            {/* Struktur blok murni tanpa bullet/dashes */}
            <div className="space-y-4">
              {certifications.map((item, index) => (
                <div
                  key={index}
                  className="p-4 bg-white/60 dark:bg-black/40 rounded-[8px] border border-slate-200/50 dark:border-slate-700/50"
                >
                  <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </motion.section>
      </div>
    </div>
  );
}
