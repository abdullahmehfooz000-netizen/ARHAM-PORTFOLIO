import { motion } from "framer-motion";
import { HiAcademicCap, HiCalendar, HiLocationMarker } from "react-icons/hi";

const education = [
  {
    title: "BACHELOR IN ARTIFICIAL INTELLIGENCE",
    institute: "IQRA UNIVERSITY",
    location: "ISLAMABAD, PAKISTAN",
    duration: "2026 - PRESENT",
    description:
      "FOCUS ON MACHINE LEARNING, DATA STRUCTURES, ALGORITHMS, AND MODERN SOFTWARE DEVELOPMENT FOR SCALABLE DIGITAL PRODUCTS.",
  },
  {
    title: "INTERMEDIATE (PRE-ENGINEERING / CS)",
    institute: "SLS COLLEGE",
    location: "PAKISTAN",
    duration: "2023 - 2025",
    description:
      "BUILT STRONG FOUNDATION IN MATHEMATICS, PROGRAMMING FUNDAMENTALS, AND PROBLEM-SOLVING SKILLS FOR SOFTWARE DEVELOPMENT.",
  },
  {
    title: "MATRICULATION",
    institute: "THE EDUCATOR",
    location: "MUZAFFARABAD, AZAD KASHMIR",
    duration: "2021 - 2023",
    description:
      "COMPLETED SECONDARY EDUCATION WITH SCIENCE SUBJECTS AND INTRODUCTION TO COMPUTER STUDIES.",
  },
];

export default function Education() {
  return (
    <section
      id="education"
      className="relative py-20 md:py-28 bg-[#030712] overflow-hidden"
    >
      {/* BACKGROUND GLOW */}
      <div className="absolute top-0 left-0 h-[300px] md:h-[400px] w-[300px] md:w-[400px] bg-blue-600/20 blur-[120px] md:blur-[150px]" />
      <div className="absolute bottom-0 right-0 h-[350px] md:h-[450px] w-[350px] md:w-[450px] bg-cyan-500/10 blur-[120px] md:blur-[160px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">

        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-4 sm:px-5 py-2 text-xs sm:text-sm text-blue-300 uppercase">
            <HiAcademicCap />
            EDUCATION
          </span>

          <h2 className="mt-6 text-3xl sm:text-4xl md:text-5xl font-black text-white uppercase">
            MY ACADEMIC{" "}
            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              JOURNEY
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-sm sm:text-base text-slate-400 leading-7 sm:leading-8 uppercase">
            EDUCATIONAL BACKGROUND THAT BUILT MY PROGRAMMING LOGIC,
            PROBLEM-SOLVING SKILLS, AND SOFTWARE DEVELOPMENT FOUNDATION.
          </p>
        </motion.div>

        {/* TIMELINE */}
        <div className="mt-14 md:mt-20 relative border-l border-white/10 pl-6 sm:pl-8 space-y-10 md:space-y-12">

          {education.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="relative"
            >

              {/* DOT */}
              <div className="absolute -left-[28px] sm:-left-[42px] top-2 h-4 sm:h-5 w-4 sm:w-5 rounded-full bg-blue-500 shadow-[0_0_20px_rgba(59,130,246,.6)]" />

              {/* CARD */}
              <div className="rounded-3xl border border-white/10 bg-white/5 p-5 sm:p-6 backdrop-blur-xl hover:border-blue-500/30 transition">

                <h3 className="text-lg sm:text-xl font-bold text-white uppercase">
                  {item.title}
                </h3>

                <p className="mt-1 text-blue-400 font-medium uppercase text-sm sm:text-base">
                  {item.institute}
                </p>

                <div className="mt-3 flex flex-wrap gap-3 sm:gap-4 text-xs sm:text-sm text-slate-400">

                  <span className="flex items-center gap-2">
                    <HiLocationMarker />
                    {item.location}
                  </span>

                  <span className="flex items-center gap-2">
                    <HiCalendar />
                    {item.duration}
                  </span>

                </div>

                <p className="mt-4 text-slate-400 leading-6 sm:leading-7 text-xs sm:text-sm uppercase">
                  {item.description}
                </p>

              </div>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}