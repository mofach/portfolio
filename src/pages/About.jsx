import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence, useScroll } from "framer-motion";
import {
  GraduationCap,
  Briefcase,
  Code,
  Users,
  ChevronDown,
} from "lucide-react";
import { personalInfo, skills } from "../data/portfolio";

export default function About() {
  const [expandedId, setExpandedId] = useState(null);
  const containerRef = useRef(null);

  // Animasi garis vertikal (Timeline Progress)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  // Fungsi Perhitungan Usia Real-time
  const getAge = (birthDateString) => {
    const today = new Date();
    const birthDate = new Date(birthDateString);
    let age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  };

  const age = getAge("2003-09-29");

  // Data Edukasi Khusus dengan Slideshow & Logo
  const educationData = [
    {
      school: "Universitas Teknologi Bandung",
      major: "Informatics Engineering",
      period: "September 2022 - June 2026 (7 Semester, 3.5 Year)",
      scoreLabel: "GPA",
      score: "3.80",
      thesis:
        "Implementation Of Serverless Backend Architecture For A Machine Learning-Based Nutrition Recommendation Mobile Application",
      images: ["/utb-1.jpg", "/utb-2.jpg", "/utb-3.jpg"],
      logo: "/utb-logo.png",
    },
    {
      school: "SMK Negeri 1 Majalaya",
      major: "Computer and Network Engineering",
      period: "July 2019 - June 2022",
      scoreLabel: "Average Final Score",
      score: "87.3",
      thesis: null,
      images: ["/smkn1-1.jpg", "/smkn1-2.jpg", "/smkn1-3.jpg"],
      logo: "/smkn1-logo.png",
    },
  ];

  // Fallback Data Organisasi
  const organizations = personalInfo.organizations || [
    {
      role: "Cloud Computing Cohort",
      organization: "Bangkit Academy",
      period: "Sep 2024 - Dec 2024",
      description:
        "Participated in an intensive cloud computing program, deploying scalable server architectures and infrastructures on the Google Cloud Platform ecosystem.",
    },
    {
      role: "Participant / Backend Engineer",
      organization: "HIMTEC x IT HOLIC",
      period: "2025",
      description:
        "Developed 'bitTaste', an AI-based instant nutrition monitoring API during a 13-hour hackathon, focusing on robust backend architecture.",
    },
  ];

  const handleToggle = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div className="w-full space-y-10 py-4 relative">
      {/* 1. HEADER UTAMA (Profil Banner Style - Light/Dark Mode Supported) */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full rounded-[16px] overflow-hidden bg-white dark:bg-[#0f172a] shadow-xl relative z-20 border border-slate-200 dark:border-slate-800"
      >
        {/* AREA BANNER (Full Lebar, Hanya Blur Ringan, Tanpa Gradien) */}
        <div className="relative w-full h-40 md:h-56 overflow-hidden">
          {/* Gambar Blur di Latar Belakang */}
          <div
            className="absolute inset-0 bg-cover bg-center blur-[1px] scale-110"
            style={{ backgroundImage: "url('/background-header.png')" }}
          ></div>
          {/* Lapisan transparan netral agar banner menyatu dengan tema tanpa gradien */}
          <div className="absolute inset-0 bg-black/10 dark:bg-black/50"></div>
        </div>

        {/* AREA KONTEN SOLID */}
        <div className="relative px-6 pb-8 md:px-12 md:pb-12 flex flex-col items-center -mt-20 md:-mt-24">
          {/* Pas Foto Bulat (Menembus Banner & Konten) */}
          <div className="w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden border-[6px] border-white dark:border-[#0f172a] shadow-lg mb-4 bg-slate-100 dark:bg-slate-800 shrink-0 relative z-10">
            <img
              src="/profile.jpeg"
              alt="Aqil Muhammad Fachrezi"
              className="w-full h-full object-cover"
              onError={(e) => {
                e.target.src = "/me1.png";
              }}
            />
          </div>

          {/* Nama Rata Tengah */}
          <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white text-center mb-6 drop-shadow-sm">
            Aqil Muhammad Fachrezi
          </h1>

          {/* Data Diri (Kiri - Tengah - Kanan) */}
          <div className="w-full max-w-2xl mx-auto space-y-1 md:space-y-2 bg-slate-50/50 dark:bg-slate-800/50 p-4 md:p-6 rounded-[12px] border border-slate-100 dark:border-slate-800">
            <HeaderInfoRow
              label="Address"
              value="Bandung, Indonesia. (40383)"
            />
            <HeaderInfoRow
              label="Date of Birth"
              value={`September 29, 2003 (${age} Years Old)`}
            />
            <HeaderInfoRow
              label="Job Priority"
              value="Backend With Express.Js Framework"
            />
            <HeaderInfoRow
              label="Academic"
              value="Fresh Graduate Informatics Engineering"
            />
            <HeaderInfoRow label="Status" value="Freelance, Open To Work" />
          </div>
        </div>
      </motion.section>

      {/* CONTAINER UNTUK ACCORDION & TIMELINE SPINE DI TENGAH */}
      <div className="relative w-full pb-10 pt-4" ref={containerRef}>
        {/* GARIS PROGRESS SCROLL VERTIKAL DI TENGAH BELAKANG (-z-10) */}
        <div className="absolute left-1/2 -translate-x-1/2 -top-10 bottom-0 w-2 md:w-3 bg-slate-200/50 dark:bg-slate-800/50 rounded-full overflow-hidden z-0 shadow-inner backdrop-blur-sm">
          <motion.div
            className="w-full h-full bg-gradient-to-b from-[var(--color-primary)] to-[var(--color-secondary)] origin-top"
            style={{ scaleY: scrollYProgress }}
          />
        </div>

        {/* LIST ACCORDION FULL KANAN KIRI */}
        <div className="space-y-6 w-full relative z-10">
          {/* 2. EDUCATION */}
          <AccordionItem
            id="education"
            title="Education"
            icon={GraduationCap}
            isExpanded={expandedId === "education"}
            onToggle={() => handleToggle("education")}
            summary="Universitas Teknologi Bandung (Informatics Engineering) & SMK Negeri 1 Majalaya..."
          >
            <div className="space-y-8 mt-6">
              {educationData.map((edu, idx) => (
                <EducationCard key={idx} data={edu} />
              ))}
            </div>
          </AccordionItem>

          {/* 3. EXPERIENCE */}
          <AccordionItem
            id="experience"
            title="Experience"
            icon={Briefcase}
            isExpanded={expandedId === "experience"}
            onToggle={() => handleToggle("experience")}
            summary="Track record in deploying robust backend systems, IT Support, and network infrastructure management..."
          >
            <div className="space-y-6 mt-4">
              {personalInfo.experience.map((exp, idx) => (
                <div
                  key={idx}
                  className="p-5 bg-white/60 dark:bg-black/40 rounded-[8px] border border-slate-200/50 dark:border-slate-700/50 shadow-sm"
                >
                  <h4 className="font-bold text-slate-800 dark:text-slate-200 text-lg">
                    {exp.role}
                  </h4>
                  <div className="flex flex-col md:flex-row md:justify-between md:items-center mt-2 gap-2">
                    <p className="text-[var(--color-secondary)] font-semibold">
                      {exp.company}
                    </p>
                    <p className="text-xs font-semibold px-3 py-1 bg-white dark:bg-slate-800 rounded-md text-slate-600 dark:text-slate-300 w-fit">
                      {exp.period}
                    </p>
                  </div>
                  <p className="text-sm text-slate-700 dark:text-slate-300 mt-3 leading-relaxed">
                    {exp.description}
                  </p>
                </div>
              ))}
            </div>
          </AccordionItem>

          {/* 4. SKILL (Technical Arsenal) */}
          <AccordionItem
            id="skills"
            title="Skill"
            icon={Code}
            isExpanded={expandedId === "skills"}
            onToggle={() => handleToggle("skills")}
            summary="Proficient in JavaScript/TypeScript ecosystems, Express.js, Laravel, Serverless architectures, and Defensive Security tools..."
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-4">
              {skills.map((skillGroup, idx) => (
                <div
                  key={idx}
                  className="p-5 bg-white/60 dark:bg-black/40 rounded-[8px] border border-slate-200/50 dark:border-slate-700/50 shadow-sm"
                >
                  <h4 className="text-sm font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider mb-4 border-b border-slate-300/50 dark:border-slate-600/50 pb-2">
                    {skillGroup.category}
                  </h4>
                  <div className="flex flex-wrap gap-2.5">
                    {skillGroup.items.map((item, i) => (
                      <span
                        key={i}
                        className="text-sm font-medium bg-white dark:bg-black/50 border border-slate-200 dark:border-slate-700 rounded-md px-3 py-1.5 text-slate-700 dark:text-slate-300 shadow-sm"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </AccordionItem>

          {/* 5. ORGANIZATION & LEADERSHIP */}
          <AccordionItem
            id="organization"
            title="Organization and Leadership"
            icon={Users}
            isExpanded={expandedId === "organization"}
            onToggle={() => handleToggle("organization")}
            summary="Active involvement in Cloud Computing cohorts (Bangkit Academy) and competitive Hackathon communities..."
          >
            <div className="space-y-6 mt-4">
              {organizations.map((org, idx) => (
                <div
                  key={idx}
                  className="p-5 bg-white/60 dark:bg-black/40 rounded-[8px] border border-slate-200/50 dark:border-slate-700/50 shadow-sm"
                >
                  <h4 className="font-bold text-slate-800 dark:text-slate-200 text-lg">
                    {org.role}
                  </h4>
                  <div className="flex flex-col md:flex-row md:justify-between md:items-center mt-2 gap-2">
                    <p className="text-[var(--color-primary)] font-semibold">
                      {org.organization}
                    </p>
                    <p className="text-xs font-semibold px-3 py-1 bg-white dark:bg-slate-800 rounded-md text-slate-600 dark:text-slate-300 w-fit">
                      {org.period}
                    </p>
                  </div>
                  <p className="text-sm text-slate-700 dark:text-slate-300 mt-3 leading-relaxed">
                    {org.description}
                  </p>
                </div>
              ))}
            </div>
          </AccordionItem>
        </div>
      </div>
    </div>
  );
}

// ----------------------------------------------------
// KOMPONEN KHUSUS: KARTU EDUKASI DENGAN SLIDESHOW
// ----------------------------------------------------
function EducationCard({ data }) {
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    if (!data.images || data.images.length === 0) return;
    const timer = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % data.images.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [data.images]);

  return (
    <div className="w-full bg-white dark:bg-[#151f32] rounded-[12px] overflow-hidden border border-slate-200 dark:border-slate-700 shadow-sm">
      {/* Bagian Atas: Background Slideshow & Logo */}
      <div className="relative w-full h-48 md:h-64 flex items-center justify-center overflow-hidden bg-slate-200 dark:bg-slate-800">
        <AnimatePresence>
          <motion.img
            key={currentImage}
            src={data.images[currentImage]}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="absolute inset-0 w-full h-full object-cover"
            onError={(e) => {
              e.target.style.display = "none";
            }}
          />
        </AnimatePresence>

        {/* Overlay gelap agar logo tetap terlihat jelas di atas background terang */}
        <div className="absolute inset-0 bg-black/40"></div>

        {/* Logo Sekolah/Kampus di Tengah */}
        <img
          src={data.logo}
          alt={`${data.school} logo`}
          className="relative z-10 h-28 md:h-36 object-contain drop-shadow-[0_10px_20px_rgba(0,0,0,0.5)]"
          onError={(e) => {
            e.target.style.display = "none";
          }}
        />
      </div>

      {/* Bagian Bawah: Detail Teks Tanpa Background */}
      <div className="p-6 md:p-8">
        <h3 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white">
          {data.school}
        </h3>
        {/* Warna berbeda dan lebih kecil untuk Jurusan */}
        <p className="text-[var(--color-primary)] font-bold text-base md:text-lg mt-1">
          {data.major}
        </p>

        <div className="mt-6 space-y-4">
          <div className="flex flex-col md:flex-row md:items-start gap-1 md:gap-4 border-b border-slate-200 dark:border-slate-700/50 pb-3">
            <span className="text-sm font-semibold text-slate-500 dark:text-slate-400 w-32 shrink-0 md:mt-0.5">
              Period
            </span>
            <span className="text-sm md:text-base font-bold text-slate-800 dark:text-slate-200">
              {data.period}
            </span>
          </div>
          <div className="flex flex-col md:flex-row md:items-start gap-1 md:gap-4 border-b border-slate-200 dark:border-slate-700/50 pb-3">
            <span className="text-sm font-semibold text-slate-500 dark:text-slate-400 w-32 shrink-0 md:mt-0.5">
              {data.scoreLabel}
            </span>
            <span className="text-sm md:text-base font-bold text-slate-800 dark:text-slate-200">
              {data.score}
            </span>
          </div>
          {data.thesis && (
            <div className="flex flex-col md:flex-row md:items-start gap-1 md:gap-4 pt-1">
              <span className="text-sm font-semibold text-slate-500 dark:text-slate-400 w-32 shrink-0 md:mt-0.5">
                Thesis
              </span>
              <span className="text-sm md:text-base font-bold text-slate-800 dark:text-slate-200 leading-relaxed">
                {data.thesis}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
// ----------------------------------------------------

// Sub-komponen Khusus Teks di Header
function HeaderInfoRow({ label, value }) {
  return (
    <div className="flex flex-row items-start md:items-center py-2.5 border-b border-slate-200 dark:border-slate-700/50 last:border-0">
      <div className="w-[35%] md:w-[30%] text-left text-sm md:text-base text-slate-500 dark:text-slate-400 font-semibold pr-2">
        {label}
      </div>
      <div className="w-[5%] md:w-[10%] text-center text-sm md:text-base text-slate-400 dark:text-slate-500 font-bold">
        :
      </div>
      <div className="w-[60%] text-right text-sm md:text-base text-slate-800 dark:text-slate-100 font-bold">
        {value}
      </div>
    </div>
  );
}

// Sub-komponen Akordeon (Full Width dengan Latar Belakang Kaca yang Kuat)
function AccordionItem({
  id,
  title,
  icon: Icon,
  isExpanded,
  onToggle,
  summary,
  children,
}) {
  return (
    <motion.div
      layout
      className="w-full glass !bg-white/40 dark:!bg-[#0f172a]/60 !backdrop-blur-xl rounded-[12px] p-[4px] shadow-lg relative"
    >
      <div
        className="bg-white/60 dark:bg-black/40 rounded-[8px] p-5 md:p-8 cursor-pointer hover:bg-white/80 dark:hover:bg-black/50 transition-colors"
        onClick={onToggle}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div
              className={`p-3 rounded-[8px] transition-colors shadow-sm ${isExpanded ? "bg-[var(--color-primary)] text-white" : "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300"}`}
            >
              <Icon size={24} />
            </div>
            <h2
              className={`text-xl md:text-2xl font-extrabold transition-colors ${isExpanded ? "text-[var(--color-primary)] dark:text-white" : "text-slate-800 dark:text-slate-200"}`}
            >
              {title}
            </h2>
          </div>
          <motion.div
            animate={{ rotate: isExpanded ? 180 : 0 }}
            transition={{ duration: 0.3 }}
            className={`p-2 rounded-full ${isExpanded ? "bg-[var(--color-primary)]/10 text-[var(--color-primary)]" : "bg-slate-200 dark:bg-slate-800 text-slate-500"}`}
          >
            <ChevronDown size={20} />
          </motion.div>
        </div>

        <AnimatePresence initial={false}>
          {isExpanded ? (
            <motion.div
              key="content"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="overflow-hidden"
            >
              <div className="h-px w-full bg-slate-300/60 dark:bg-slate-700/60 mt-6 mb-2"></div>
              {children}
            </motion.div>
          ) : (
            <motion.div
              key="summary"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="mt-4 pl-[4.5rem] md:pl-[5.5rem] max-h-12 overflow-hidden [mask-image:linear-gradient(to_bottom,black_40%,transparent_100%)]"
            >
              <p className="text-sm md:text-base font-medium text-slate-600 dark:text-slate-400 leading-relaxed truncate whitespace-normal">
                {summary}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
