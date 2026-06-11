import { motion } from "framer-motion";
import {
  ChevronRight,
  Download,
  Server,
  Shield,
  Layout,
  Briefcase,
  AlertTriangle,
  ShieldCheck,
} from "lucide-react";
import { Link } from "react-router-dom";

export default function Home() {
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <div className="space-y-20 md:space-y-32 pb-12 overflow-x-hidden">
      {/* 1. HERO SECTION (Backend Engineering + Blue Team Focus) */}
      <motion.section
        initial="hidden"
        animate="visible"
        variants={fadeInUp}
        className="relative pt-4 md:pt-12 flex flex-col md:flex-row items-center gap-12 min-h-[80vh]"
      >
        <div className="w-full md:w-3/5 text-left z-20 flex flex-col items-start">
          {/* LOGO HORIZONTAL - Diperbesar Signifikan */}
          <img
            src="/logo-horizontal.png"
            alt="AqilMF Logo"
            className="h-24 md:h-36 lg:h-[200px] mb-8 object-contain drop-shadow-md"
            onError={(e) => {
              e.target.style.display = "none";
            }}
          />

          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[var(--color-primary)]/10 dark:bg-[var(--color-primary)]/20 border border-[var(--color-primary)]/20 text-[var(--color-primary)] text-xs font-bold uppercase tracking-wider mb-6 backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--color-primary)] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--color-primary)]"></span>
            </span>
            Available for Work
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-[4.5rem] font-extrabold text-slate-900 dark:text-white leading-[1.1] mb-6">
            Engineering Backends. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-secondary)]">
              Secured by Design.
            </span>
          </h1>

          <p className="text-slate-600 dark:text-slate-300 text-base md:text-lg leading-relaxed mb-8 max-w-xl backdrop-blur-[2px] bg-white/10 dark:bg-black/10 p-2 md:p-0 rounded-lg">
            I am Aqil Muhammad Fachrezi. A Software Engineer specialized in
            crafting resilient backend architectures. I build scalable RESTful
            APIs and serverless ecosystems, reinforced by Blue Team security
            capabilities to protect logic and data from modern threats.
          </p>

          <div className="flex flex-wrap gap-4">
            <Link
              to="/projects"
              className="pill bg-[var(--color-primary)] text-white hover:brightness-110 transition-all font-semibold shadow-lg shadow-[var(--color-primary)]/20 flex items-center gap-2"
            >
              Explore Projects <ChevronRight size={16} />
            </Link>
            <a
              href="/master-resume.pdf"
              download="Master_Resume_AqilMF.pdf"
              className="pill glass flex items-center gap-2 font-medium hover:scale-[1.02] transition-transform text-slate-800 dark:text-white"
            >
              <Download size={16} /> Master Resume
            </a>
          </div>
        </div>

        {/* Kolom Gambar Hero (Kanan) */}
        <div className="w-full md:w-2/5 relative h-[400px] md:h-[600px] flex justify-center items-center mt-12 md:mt-0 z-10">
          <div className="absolute inset-0 bg-gradient-to-tr from-[var(--color-primary)]/30 to-[var(--color-secondary)]/20 rounded-full blur-[60px] -z-10"></div>
          <div className="absolute bottom-[10%] w-[80%] h-16 bg-white/20 dark:bg-black/20 backdrop-blur-md rounded-[100%] border-t border-white/40 shadow-2xl -z-10 transform -rotate-6"></div>

          <img
            src="/me1.webp"
            alt="Aqil sitting sideways"
            className="absolute bottom-[12%] md:bottom-[5%] right-0 w-[120%] md:w-[150%] max-w-none object-contain drop-shadow-2xl scale-110 origin-bottom hover:scale-125 transition-transform duration-700"
            onError={(e) => {
              e.target.style.display = "none";
            }}
          />
        </div>
      </motion.section>

      {/* 2. THE PROBLEM & SOLUTION (Backend & Blue Team Narrative) */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={fadeInUp}
        className="glass rounded-[12px] p-[4px] relative z-20"
      >
        <div className="bg-white/40 dark:bg-black/20 rounded-[8px] p-8 md:p-12 flex flex-col md:flex-row gap-10 items-center">
          <div className="w-full md:w-1/2 space-y-5">
            <div className="w-12 h-12 bg-red-100 dark:bg-red-900/30 rounded-[8px] flex items-center justify-center text-red-500 mb-2">
              <AlertTriangle size={24} />
            </div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
              The Industry Bottleneck
            </h2>
            <p className="text-slate-700 dark:text-slate-300 leading-relaxed text-sm md:text-base">
              Modern businesses frequently face fragmented software
              architectures and hidden security vulnerabilities. Data shows that
              web application attacks{" "}
              <a
                href="https://www.indusface.com/blog/key-vulnerability-statistics/"
                target="_blank"
                rel="noreferrer"
                className="text-red-500 hover:text-red-600 dark:text-red-400 dark:hover:text-red-300 font-semibold underline decoration-red-500/50 hover:decoration-red-600 transition-colors"
              >
                spiked by 56% to 6.29 billion incidents globally
              </a>
              , while{" "}
              <a
                href="https://www.edgescan.com/stats-report/"
                target="_blank"
                rel="noreferrer"
                className="text-red-500 hover:text-red-600 dark:text-red-400 dark:hover:text-red-300 font-semibold underline decoration-red-500/50 hover:decoration-red-600 transition-colors"
              >
                over 20% of full-stack vulnerabilities are rated high or
                critical
              </a>
              . A beautiful user interface loses all value if the backend
              infrastructure collapses under load, which{" "}
              <a
                href="https://cssauthor.com/why-backend-stability-matters-more-than-your-storefront-design/"
                target="_blank"
                rel="noreferrer"
                className="text-red-500 hover:text-red-600 dark:text-red-400 dark:hover:text-red-300 font-semibold underline decoration-red-500/50 hover:decoration-red-600 transition-colors"
              >
                drives over 20% of users to permanently abandon a purchase
              </a>
              . These bottlenecks stem not just from unoptimized code, but from
              a lack of engineering discipline, responsible ownership, and agile
              problem-solving.
            </p>
          </div>

          <div className="hidden md:block w-px h-40 bg-slate-300/50 dark:bg-slate-700/50 mx-4"></div>

          <div className="w-full md:w-1/2 space-y-5">
            <div className="w-12 h-12 bg-[var(--color-primary)]/10 dark:bg-[var(--color-primary)]/20 rounded-[8px] flex items-center justify-center text-[var(--color-primary)] mb-2">
              <ShieldCheck size={24} />
            </div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
              The Engineering Solution
            </h2>
            <p className="text-slate-700 dark:text-slate-300 leading-relaxed text-sm md:text-base">
              I bridge these gaps by engineering secure, reliable digital
              systems driven by accountability and continuous growth.
              Specializing in robust backend architectures—primarily using
              JavaScript/TypeScript and Express.js—I build highly efficient
              software solutions. I am an adaptive, resilient developer who
              masterfully leverages AI tools to accelerate velocity while
              maintaining absolute precision. Backed by a defensive network
              security mindset and a disciplined approach to full-stack,
              software, and general IT management, I bring the leadership and
              grit needed to transform volatile infrastructures into scalable
              business solutions.
            </p>
          </div>
        </div>
      </motion.section>

      {/* 3. ABOUT THIS PLATFORM */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={fadeInUp}
        className="relative z-20"
      >
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">
            Navigating This Portfolio
          </h2>
          <p className="text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
            This web acts as a centralized repository of my professional
            timeline, detailing my capabilities from writing algorithms to
            deploying serverless architectures.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glass rounded-[12px] p-8 text-center group hover:-translate-y-2 transition-transform duration-300">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
              Academic & Career
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Tracing my journey through a 3.5-year Informatics Engineering
              degree, specialized coursework, and professional internships.
            </p>
          </div>
          <div className="glass rounded-[12px] p-8 text-center group hover:-translate-y-2 transition-transform duration-300">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
              Project Case Studies
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Examining the exact stacks, architectures, and problem-solving
              methodologies behind my 10+ featured technical projects.
            </p>
          </div>
          <div className="glass rounded-[12px] p-8 text-center group hover:-translate-y-2 transition-transform duration-300">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
              Verified Milestones
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Documentation of international hackathon victories, top academic
              honors, and industry-standard certifications.
            </p>
          </div>
        </div>
      </motion.section>

      {/* 4. OFFER & AVAILABILITY */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={fadeInUp}
        className="glass rounded-[12px] p-[4px] relative z-20"
      >
        <div className="bg-gradient-to-br from-white/60 to-white/10 dark:from-slate-900/60 dark:to-black/20 rounded-[8px] p-8 md:p-12 flex flex-col md:flex-row items-center gap-12 overflow-hidden">
          <div className="w-full md:w-5/12 order-2 md:order-1 relative h-72 md:h-96 pointer-events-none mt-10 md:mt-0">
            <img
              src="/me2.webp"
              alt="Aqil focused on laptop"
              className="absolute bottom-[-2rem] md:bottom-[-4rem] left-1/2 -translate-x-1/2 w-[160%] h-[160%] md:w-[170%] md:h-[170%] object-contain drop-shadow-[0_20px_30px_rgba(0,0,0,0.3)] z-10 origin-bottom"
              onError={(e) => {
                e.target.style.display = "none";
              }}
            />
          </div>

          <div className="w-full md:w-7/12 order-1 md:order-2 z-20">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-3">
              Ready to Contribute
            </h2>
            <p className="text-slate-800 dark:text-slate-200 font-medium mb-4">
              Availability:{" "}
              <span className="text-[var(--color-primary)] font-bold px-2 py-1 bg-[var(--color-primary)]/10 rounded-[4px]">
                Full-time • Part-time • Internships • Freelance
              </span>
            </p>
            <p className="text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
              I am a highly adaptable software engineer. My expertise follows a
              strategic hierarchy based on where I can deliver the most
              immediate impact:
            </p>

            <ul className="space-y-5">
              <li className="flex items-start gap-4">
                <div className="bg-[var(--color-primary)]/10 p-2 rounded-[8px] shrink-0">
                  <Server className="text-[var(--color-primary)]" size={20} />
                </div>
                <div>
                  <strong className="text-slate-900 dark:text-white block mb-1">
                    1. Backend Development (Primary Focus)
                  </strong>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    Architecting RESTful APIs, databases, and logic pipelines.
                    Heavy preference for JavaScript ecosystems like
                    Express.js/Node.js.
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="bg-slate-200 dark:bg-slate-800 p-2 rounded-[8px] shrink-0">
                  <Layout
                    className="text-slate-600 dark:text-slate-300"
                    size={20}
                  />
                </div>
                <div>
                  <strong className="text-slate-900 dark:text-white block mb-1">
                    2. Full-Stack / Web Engineering
                  </strong>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    Capable of delivering end-to-end applications, seamlessly
                    connecting robust servers with modern frontend frameworks.
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="bg-slate-200 dark:bg-slate-800 p-2 rounded-[8px] shrink-0">
                  <Shield
                    className="text-slate-600 dark:text-slate-300"
                    size={20}
                  />
                </div>
                <div>
                  <strong className="text-slate-900 dark:text-white block mb-1">
                    3. Software & IT Ecosystems
                  </strong>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    Comfortable navigating adjacent technologies, from Android
                    mobile development to Cloud infrastructure and IoT.
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="bg-[var(--color-secondary)]/10 p-2 rounded-[8px] shrink-0">
                  <Briefcase
                    className="text-[var(--color-secondary)] dark:text-blue-400"
                    size={20}
                  />
                </div>
                <div>
                  <strong className="text-slate-900 dark:text-white block mb-1">
                    4. Value-Driven Adaptability
                  </strong>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    Above all, I am a problem solver. If an organization needs a
                    logical mind to build technology and drive value, I am ready
                    to execute.
                  </p>
                </div>
              </li>
            </ul>

            <div className="mt-10">
              <Link
                to="/contact"
                className="pill bg-[var(--color-secondary)] text-white hover:brightness-110 transition-all font-semibold inline-flex items-center gap-2 text-sm shadow-md"
              >
                Start a Conversation <ChevronRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </motion.section>
    </div>
  );
}
