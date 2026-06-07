import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink, Code } from "lucide-react";
import { projects } from "../data/portfolio";

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  // Fungsi untuk menutup modal
  const closeModal = () => setSelectedProject(null);

  return (
    <div className="space-y-8">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
          Featured Projects
        </h1>
        <p className="text-slate-600 dark:text-slate-400 mt-2">
          A collection of systems, architectures, and applications I have built.
        </p>
      </div>

      {/* Grid Kartu Proyek */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            className="glass rounded-[12px] p-[4px] cursor-pointer hover:scale-[1.02] transition-transform"
            onClick={() => setSelectedProject(project)}
          >
            {/* Inner Container: Radius 12px - 4px = 8px */}
            <div className="bg-white/40 dark:bg-black/20 rounded-[8px] h-full flex flex-col overflow-hidden">
              {/* Tempat Screenshot Resolusi Tinggi (Mockup) */}
              <div className="h-40 bg-slate-200 dark:bg-slate-800 flex items-center justify-center border-b border-white/20">
                <span className="text-xs text-slate-500">
                  Screenshot: {project.title}
                </span>
              </div>

              <div className="p-5 flex flex-col flex-grow">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-primary)] mb-2 block">
                  {project.category}
                </span>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2 leading-tight">
                  {project.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-4 flex-grow">
                  {project.shortDesc}
                </p>

                {/* Tech Stack Tags Limit to 3 */}
                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.techStack.slice(0, 3).map((tech, i) => (
                    <span
                      key={i}
                      className="text-[10px] bg-white/60 dark:bg-black/40 border border-slate-200 dark:border-slate-700 px-2 py-1 rounded-[4px] text-slate-700 dark:text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.techStack.length > 3 && (
                    <span className="text-[10px] bg-transparent text-slate-500 px-1 py-1">
                      +{project.techStack.length - 3} more
                    </span>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Modal / Detail View */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            {/* Latar Belakang Modal (Overlay) */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
              onClick={closeModal}
            />

            {/* Konten Modal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="glass rounded-[12px] p-[4px] relative w-full max-w-2xl z-10 shadow-2xl"
            >
              <div className="bg-white/80 dark:bg-slate-900/80 rounded-[8px] overflow-hidden flex flex-col max-h-[85vh]">
                {/* Tombol Tutup */}
                <button
                  onClick={closeModal}
                  className="absolute top-4 right-4 p-2 bg-black/5 dark:bg-white/10 hover:bg-black/10 dark:hover:bg-white/20 rounded-full transition-colors z-20"
                >
                  <X size={16} className="text-slate-800 dark:text-white" />
                </button>

                {/* Gambar Placeholder Modal */}
                <div className="w-full h-48 sm:h-64 bg-slate-200 dark:bg-slate-800 flex items-center justify-center shrink-0">
                  <span className="text-slate-500">
                    High-Res Asset of {selectedProject.title}
                  </span>
                </div>

                {/* Info Detail (Bisa digulir jika panjang) */}
                <div className="p-6 sm:p-8 overflow-y-auto">
                  <span className="text-xs font-bold uppercase tracking-wider text-[var(--color-primary)] mb-2 block">
                    {selectedProject.category}
                  </span>
                  <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
                    {selectedProject.title}
                  </h2>

                  <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed mb-6">
                    {selectedProject.fullDesc}
                  </p>

                  <h4 className="text-sm font-semibold text-slate-900 dark:text-white mb-3">
                    Technologies Used:
                  </h4>
                  <div className="flex flex-wrap gap-2 mb-8">
                    {selectedProject.techStack.map((tech, i) => (
                      <span
                        key={i}
                        className="text-xs bg-black/5 dark:bg-white/10 px-3 py-1.5 rounded-[6px] font-medium text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Tombol Aksi Opsional (Github / Demo) */}
                  <div className="flex gap-4 pt-4 border-t border-slate-200 dark:border-slate-700">
                    <button className="pill flex items-center gap-2 bg-[var(--color-primary)] text-white hover:bg-blue-600 transition-colors text-sm">
                      <ExternalLink size={14} /> Live Demo
                    </button>
                    <button className="pill flex items-center gap-2 bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-white hover:bg-slate-300 dark:hover:bg-slate-700 transition-colors text-sm">
                      <Code size={14} /> Source Code
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
