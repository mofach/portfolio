import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence, useScroll } from "framer-motion";
import {
  GraduationCap,
  Briefcase,
  Code,
  Users,
  ChevronDown,
  MapPin,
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
      title: "Universitas Teknologi Bandung",
      location:
        "Jl. Soekarno-Hatta No.378, Kb. Lega, Kec. Bojongloa Kidul, Kota Bandung, Jawa Barat 40235",
      locationUrl: "https://maps.app.goo.gl/KhkQ82P71qvBgvqD6",
      subtitle: "Informatics Engineering - Computer and Network Security",
      period: "September 2022 - June 2026 (7 Semester, 3.5 Year)",
      status: null,
      scoreLabel: "GPA",
      score: "3.80",
      descriptionTitle: "Thesis",
      description:
        "Implementation Of Serverless Backend Architecture For A Machine Learning-Based Nutrition Recommendation Mobile Application",
      bulletsTitle: null,
      bullets: null,
      images: ["/utb-1.webp", "/utb-2.webp", "/utb-3.webp"],
      logo: "/utb-logo.png",
      marqueeLogos: null,
    },
    {
      title: "SMK Negeri 1 Majalaya",
      location:
        "Jl. H. Idris Jl. Rancajigang No.99, Sukamukti, Kec. Majalaya, Kabupaten Bandung, Jawa Barat 40382",
      locationUrl: "https://maps.app.goo.gl/NrY7mAXdevfZsaju8",
      subtitle: "Computer and Network Engineering",
      period: "July 2019 - June 2022",
      status: null,
      scoreLabel: "Average Final Score",
      score: "87.3",
      descriptionTitle: null,
      description: null,
      bulletsTitle: null,
      bullets: null,
      images: ["/smkn1-1.webp", "/smkn1-2.webp", "/smkn1-3.webp"],
      logo: "/smkn1-logo.png",
      marqueeLogos: null,
    },
  ];

  // Data Experience Khusus (Real Data)
  const experienceData = [
    {
      title: "Bangkit Academy 2024 Batch 2",
      subtitle: "Cloud Computing Cohort",
      period: "Sep 2024 - Dec 2024",
      status: "Independent Study Program",
      scoreLabel: "Average Final Score",
      score: "92.50 (A)",
      descriptionTitle: "Capstone Project (Product Based)",
      description: "NYAM (Not Your Average Menu) - Food Recommendation System",
      bulletsTitle: "Key Responsibilities",
      bullets: [
        "Google Cloud Engineer Learning Path",
        "DevOps Engineer, SRE Learning Path",
        "Belajar Dasar Pemrograman Web",
        "Belajar Dasar Pemrograman JavaScript",
        "Belajar Membuat Aplikasi Back-End untuk Pemula dengan Google Cloud",
        "Google Cloud Computing Foundations",
        "Applied Machine Learning for Cloud Engineer",
        "Menjadi Google Cloud Engineer",
        "Introduction to AI",
        "Application Development with Cloud Run",
        "Preparing for Associate Cloud Engineer Certification",
        "Capstone / Final Project",
        "Soft skill & Career Development",
      ],
      images: ["/bangkit-1.webp", "/bangkit-2.webp"],
      logo: "/bangkit-logo.png",
      marqueeLogos: [
        "/logo-kemendikbud.png",
        "/logo-vokasi.png",
        "/logo-msib.png",
        "/logo-kampus-merdeka.png",
        "/logo-google.png",
        "/logo-goto.png",
        "/logo-traveloka.png",
        "/logo-tokopedia.png",
        "/logo-deeptech.svg",
        "/logo-dicoding.png",
      ],
    },
    {
      title: "Kantor Desa Talun",
      location:
        "Awilega Ciekek No.55, RT.02/RW.01, Talun, Kec. Ibun, Kabupaten Bandung, Jawa Barat 40383",
      locationUrl: "https://maps.app.goo.gl/dsTeY3WZA6SfkjW29",
      subtitle: "IT Support & Front Office",
      period: "Jul 2021 - Sep 2021",
      status: "Vocational Middle School Internship",
      scoreLabel: "Final Score",
      score: "93.86",
      descriptionTitle: null,
      description: null,
      bulletsTitle: "Key Responsibilities",
      bullets: [
        "Network Installation",
        "PC Troubleshooting",
        "Office Administration",
      ],
      images: ["/talun-1.webp", "/talun-2.webp", "/talun-3.webp"],
      logo: "/talun-logo.png",
      marqueeLogos: null,
    },
  ];

  // Fallback Data Organisasi
  const organizations = personalInfo.organizations || [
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
      {/* 1. HEADER UTAMA (Solid/Opaque sesuai instruksi sebelumnya) */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full rounded-[16px] overflow-hidden bg-white dark:bg-[#0f172a] shadow-xl relative z-20 border border-slate-200 dark:border-slate-800"
      >
        {/* AREA BANNER */}
        <div className="relative w-full h-40 md:h-56 overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center blur-[1px] scale-110"
            style={{ backgroundImage: "url('/background-header.webp')" }}
          ></div>
          <div className="absolute inset-0 bg-black/10 dark:bg-black/50"></div>
        </div>

        {/* AREA KONTEN SOLID */}
        <div className="relative px-6 pb-8 md:px-12 md:pb-12 flex flex-col items-center -mt-20 md:-mt-24">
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

          <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white text-center mb-6 drop-shadow-sm">
            Aqil Muhammad Fachrezi
          </h1>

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
        {/* GARIS PROGRESS SCROLL VERTIKAL DI TENGAH BELAKANG */}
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
                <ShowcaseCard
                  key={idx}
                  data={edu}
                  accentColor="var(--color-primary)"
                />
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
            summary="Bangkit Academy Cloud Computing Cohort, IT Support at Kantor Desa Talun..."
          >
            <div className="space-y-8 mt-6">
              {experienceData.map((exp, idx) => (
                <ShowcaseCard
                  key={idx}
                  data={exp}
                  // Warna teks instansi dan posisi disamakan dengan edukasi
                  accentColor="var(--color-primary)"
                />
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
                  // Transparansi disesuaikan
                  className="p-5 bg-white/40 dark:bg-black/30 backdrop-blur-sm rounded-[8px] border border-slate-200/50 dark:border-slate-700/50 shadow-sm"
                >
                  <h4 className="text-sm font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider mb-4 border-b border-slate-300/50 dark:border-slate-600/50 pb-2">
                    {skillGroup.category}
                  </h4>
                  <div className="flex flex-wrap gap-2.5">
                    {skillGroup.items.map((item, i) => (
                      <span
                        key={i}
                        className="text-sm font-medium bg-white/60 dark:bg-black/40 border border-slate-200 dark:border-slate-700 rounded-md px-3 py-1.5 text-slate-700 dark:text-slate-300 shadow-sm"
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
            summary="Active involvement in competitive Hackathon communities and tech organizations..."
          >
            <div className="space-y-6 mt-4">
              {organizations.map((org, idx) => (
                <div
                  key={idx}
                  // Transparansi disesuaikan
                  className="p-5 bg-white/40 dark:bg-black/30 backdrop-blur-sm rounded-[8px] border border-slate-200/50 dark:border-slate-700/50 shadow-sm"
                >
                  <h4 className="font-bold text-slate-800 dark:text-slate-200 text-lg">
                    {org.role}
                  </h4>
                  <div className="flex flex-col md:flex-row md:justify-between md:items-center mt-2 gap-2">
                    <p className="text-[var(--color-primary)] font-semibold">
                      {org.organization}
                    </p>
                    <p className="text-xs font-semibold px-3 py-1 bg-white/80 dark:bg-slate-800/80 rounded-md text-slate-600 dark:text-slate-300 w-fit">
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
// KOMPONEN KHUSUS: KARTU MULTIGUNA DENGAN SLIDESHOW
// ----------------------------------------------------
function ShowcaseCard({ data, accentColor }) {
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    if (!data.images || data.images.length === 0) return;
    const timer = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % data.images.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [data.images]);

  return (
    // Transparansi 25-50% (bg-opacity diturunkan)
    <div className="w-full bg-white/50 dark:bg-[#151f32]/40 backdrop-blur-md rounded-[12px] overflow-hidden border border-white/40 dark:border-slate-700/50 shadow-sm">
      {/* Bagian Atas: Background Slideshow & Logo */}
      <div className="relative w-full h-56 md:h-72 flex flex-col items-center justify-center overflow-hidden bg-slate-200/50 dark:bg-slate-800/50">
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

        {/* Overlay gelap */}
        <div className="absolute inset-0 bg-black/40"></div>

        {/* Logo Instansi di Tengah */}
        <img
          src={data.logo}
          alt={`${data.title} logo`}
          // Jika ada marquee, posisikan sedikit ke atas agar tidak bertumpuk
          className={`relative z-10 h-28 md:h-36 object-contain drop-shadow-[0_10px_20px_rgba(0,0,0,0.5)] ${data.marqueeLogos ? "mb-6" : ""}`}
          onError={(e) => {
            e.target.style.display = "none";
          }}
        />

        {/* MARQUEE LOGOS (Khusus Bangkit) */}
        {data.marqueeLogos && (
          <div className="absolute bottom-0 w-full h-12 md:h-14 bg-white/10 dark:bg-black/30 backdrop-blur-sm border-t border-white/20 dark:border-white/10 overflow-hidden flex items-center">
            {/* Gradien Blur Kiri-Kanan */}
            <div className="absolute inset-0 z-20 pointer-events-none bg-gradient-to-r from-slate-200 via-transparent to-slate-200 dark:from-[#111827] dark:via-transparent dark:to-[#111827] opacity-80"></div>

            <div className="flex w-max shrink-0 z-10">
              <motion.div
                animate={{ x: ["0%", "-50%"] }}
                transition={{ duration: 25, ease: "linear", repeat: Infinity }}
                className="flex items-center gap-6 md:gap-10 pr-6 md:pr-10 shrink-0 w-max"
              >
                {/* Array dilipatgandakan untuk loop yang seamless */}
                {[...data.marqueeLogos, ...data.marqueeLogos].map((src, i) => (
                  <img
                    key={i}
                    src={src}
                    alt="partner"
                    className="h-5 md:h-7 object-contain opacity-90 drop-shadow-md"
                    onError={(e) => (e.target.style.display = "none")}
                  />
                ))}
              </motion.div>
            </div>
          </div>
        )}
      </div>

      {/* Bagian Bawah: Detail Teks */}
      <div className="p-6 md:p-8">
        <h3 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white">
          {data.title}
        </h3>

        {/* Logika untuk memunculkan Alamat & Ikon jika datanya ada */}
        {data.location && (
          <a
            href={data.locationUrl}
            target="_blank"
            rel="noopener noreferrer"
            // font-bold dihapus dan diganti menjadi font-normal
            className="flex items-start gap-1.5 mt-2 text-base md:text-lg font-normal text-slate-900 dark:text-white hover:text-[var(--color-primary)] dark:hover:text-[var(--color-primary)] transition-colors group"
          >
            <MapPin
              size={20}
              className="shrink-0 mt-0.5 group-hover:scale-110 transition-transform"
            />
            <span className="leading-snug">{data.location}</span>
          </a>
        )}

        <p
          className="font-bold text-base md:text-lg mt-2"
          style={{ color: accentColor }}
        >
          {data.subtitle}
        </p>

        <div className="mt-6 space-y-4">
          <div className="flex flex-col md:flex-row md:items-start gap-1 md:gap-4 border-b border-slate-200/50 dark:border-slate-700/50 pb-3">
            <span className="text-sm font-semibold text-slate-500 dark:text-slate-400 w-32 shrink-0 md:mt-0.5">
              Period
            </span>
            <span className="text-sm md:text-base font-bold text-slate-800 dark:text-slate-200">
              {data.period}
            </span>
          </div>

          {/* Menampilkan Status jika datanya tersedia */}
          {data.status && (
            <div className="flex flex-col md:flex-row md:items-start gap-1 md:gap-4 border-b border-slate-200/50 dark:border-slate-700/50 pb-3">
              <span className="text-sm font-semibold text-slate-500 dark:text-slate-400 w-32 shrink-0 md:mt-0.5">
                Status
              </span>
              <span className="text-sm md:text-base font-bold text-slate-800 dark:text-slate-200">
                {data.status}
              </span>
            </div>
          )}

          {/* Menampilkan Nilai/GPA jika datanya tersedia */}
          {data.score && (
            <div className="flex flex-col md:flex-row md:items-start gap-1 md:gap-4 border-b border-slate-200/50 dark:border-slate-700/50 pb-3">
              <span className="text-sm font-semibold text-slate-500 dark:text-slate-400 w-32 shrink-0 md:mt-0.5">
                {data.scoreLabel}
              </span>
              <span className="text-sm md:text-base font-bold text-slate-800 dark:text-slate-200">
                {data.score}
              </span>
            </div>
          )}

          {data.description && (
            <div
              className={`flex flex-col md:flex-row md:items-start gap-1 md:gap-4 pt-1 ${data.bullets ? "border-b border-slate-200/50 dark:border-slate-700/50 pb-3" : ""}`}
            >
              <span className="text-sm font-semibold text-slate-500 dark:text-slate-400 w-32 shrink-0 md:mt-0.5">
                {data.descriptionTitle}
              </span>
              <span className="text-sm md:text-base font-bold text-slate-800 dark:text-slate-200 leading-relaxed">
                {data.description}
              </span>
            </div>
          )}

          {data.bullets && (
            <div className="flex flex-col md:flex-row md:items-start gap-1 md:gap-4 pt-1">
              <span className="text-sm font-semibold text-slate-500 dark:text-slate-400 w-32 shrink-0 md:mt-0.5">
                {data.bulletsTitle}
              </span>
              <ul className="list-disc list-inside text-sm md:text-base font-medium text-slate-800 dark:text-slate-200 leading-relaxed space-y-1">
                {data.bullets.map((bullet, idx) => (
                  <li key={idx} className="marker:text-[var(--color-primary)]">
                    {bullet}
                  </li>
                ))}
              </ul>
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

// Sub-komponen Akordeon (Transparansi disesuaikan)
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
      // Transparansi 25-50%
      className="w-full glass !bg-white/30 dark:!bg-[#0f172a]/40 !backdrop-blur-xl rounded-[12px] p-[4px] shadow-lg relative"
    >
      <div
        className="bg-white/40 dark:bg-black/30 rounded-[8px] p-5 md:p-8 cursor-pointer hover:bg-white/60 dark:hover:bg-black/40 transition-colors backdrop-blur-sm"
        onClick={onToggle}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div
              className={`p-3 rounded-[8px] transition-colors shadow-sm ${isExpanded ? "bg-[var(--color-primary)] text-white" : "bg-white/80 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300"}`}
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
            className={`p-2 rounded-full ${isExpanded ? "bg-[var(--color-primary)]/10 text-[var(--color-primary)]" : "bg-slate-200/50 dark:bg-slate-800/50 text-slate-500"}`}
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
              <div className="h-px w-full bg-slate-300/40 dark:bg-slate-700/40 mt-6 mb-2"></div>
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
              <p className="text-sm md:text-base font-medium text-slate-700 dark:text-slate-300 leading-relaxed truncate whitespace-normal">
                {summary}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
