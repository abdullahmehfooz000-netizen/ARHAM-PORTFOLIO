import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";

import profileImg from "../../assets/images/profile.png";
import resumeFile from "../../assets/images/resume.pdf";

import {
  FaGithub,
  FaLinkedin,
  FaFacebook,
  FaInstagram,
  FaDownload,
} from "react-icons/fa";

import {
  HiArrowRight,
  HiLocationMarker,
  HiMail,
  HiSparkles,
} from "react-icons/hi";

/* ================= SOCIALS ================= */

const socials = [
  { icon: FaGithub, link: "https://github.com/" },
  { icon: FaLinkedin, link: "https://linkedin.com/" },
  { icon: FaFacebook, link: "https://facebook.com/" },
  { icon: FaInstagram, link: "https://instagram.com/" },
];

/* ================= STATS ================= */

const stats = [
  { value: "20+", title: "Projects" },
  { value: "1+", title: "Years Experience" },
  { value: "Shopify", title: "Specialist" },
  { value: "100%", title: "Commitment" },
];

/* ================= ANIMATIONS ================= */

const fadeLeft = {
  hidden: { opacity: 0, x: -80 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.8 } },
};

const fadeRight = {
  hidden: { opacity: 0, x: 80 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.8 } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden bg-[#030712]"
    >

      {/* BACKGROUND */}
      <div className="absolute inset-0">
        <motion.div
          animate={{ x: [0, 120, 0], y: [0, -80, 0] }}
          transition={{ duration: 18, repeat: Infinity }}
          className="absolute -left-44 -top-44 h-[400px] w-[400px] md:h-[550px] md:w-[550px] rounded-full bg-blue-600/20 blur-[160px]"
        />

        <motion.div
          animate={{ x: [0, -120, 0], y: [0, 80, 0] }}
          transition={{ duration: 22, repeat: Infinity }}
          className="absolute bottom-0 right-0 h-[450px] w-[450px] md:h-[650px] md:w-[650px] rounded-full bg-cyan-500/10 blur-[200px]"
        />

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,.04),transparent_60%)]" />
      </div>

      {/* MAIN */}
      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col-reverse lg:flex-row items-center justify-between gap-16 px-6 pt-28 lg:pt-36 lg:px-10">

        {/* LEFT */}
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="visible"
          className="w-full lg:max-w-2xl text-center lg:text-left"
        >

          {/* BADGE */}
          <motion.div variants={fadeLeft}>
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-2 text-xs md:text-sm text-emerald-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              Available for Shopify Projects
            </span>
          </motion.div>

          {/* TITLE */}
          <motion.h1
            variants={fadeLeft}
            className="mt-8 text-4xl md:text-6xl lg:text-7xl font-black text-white leading-tight"
          >
            BUILDING
            <span className="block bg-gradient-to-r from-green-400 via-cyan-300 to-blue-500 bg-clip-text text-transparent">
              SHOPIFY STORES
            </span>
            THAT CONVERT
          </motion.h1>

          {/* NAME */}
          <motion.h2
            variants={fadeLeft}
            className="mt-6 text-2xl md:text-3xl font-bold text-white"
          >
            I’M{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-cyan-400">
              SARDAR ARHAM ALI
            </span>
          </motion.h2>

          {/* TYPE */}
          <motion.div
            variants={fadeLeft}
            className="mt-6 text-lg md:text-2xl text-green-300 font-semibold"
          >
            <TypeAnimation
              sequence={[
                "Shopify Developer",
                2000,
                "E-commerce Specialist",
                2000,
                "UI/UX Designer",
                2000,
              ]}
              speed={45}
              repeat={Infinity}
            />
          </motion.div>

          {/* DESCRIPTION */}
          <motion.p
            variants={fadeLeft}
            className="mt-6 text-sm md:text-lg text-slate-400 leading-7 md:leading-9"
          >
            I build high-converting Shopify stores with modern UI/UX,
            custom Liquid development, and performance optimization.
          </motion.p>

          {/* BUTTONS */}
          <motion.div
            variants={fadeLeft}
            className="mt-10 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
          >
            <a
              href="#projects"
              className="flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-green-500 to-cyan-500 px-6 py-3 text-white font-semibold"
            >
              View Projects <HiArrowRight />
            </a>

           <a
  href={resumeFile}
  download="SARDAR_ARHAM_ALI_CV.pdf"
  className="flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 py-3 text-white"
>
  <FaDownload /> Download CV
</a>
          </motion.div>

          {/* STATS */}
          <motion.div
            variants={fadeLeft}
            className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4"
          >
            {stats.map((s) => (
              <div
                key={s.title}
                className="rounded-xl border border-white/10 bg-white/5 p-4 text-center"
              >
                <h3 className="text-xl md:text-3xl font-black text-white">
                  {s.value}
                </h3>
                <p className="text-xs md:text-sm text-slate-400">{s.title}</p>
              </div>
            ))}
          </motion.div>

        </motion.div>

        {/* RIGHT */}
        <motion.div
          variants={fadeRight}
          initial="hidden"
          animate="visible"
          className="relative flex justify-center"
        >

          {/* IMAGE */}
          <div className="rounded-full border border-white/10 bg-white/5 p-3 md:p-4">
            <div className="h-[250px] w-[250px] sm:h-[320px] sm:w-[320px] md:h-[420px] md:w-[420px] overflow-hidden rounded-full">
              <img
                src={profileImg}
                alt="Profile"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          {/* BADGE */}
          <div className="hidden sm:block absolute top-10 right-0 rounded-xl bg-green-500/10 border border-green-400/20 px-4 py-2 text-green-300 text-sm">
            SHOPIFY DEVELOPER
          </div>

        </motion.div>

      </div>
    </section>
  );
}