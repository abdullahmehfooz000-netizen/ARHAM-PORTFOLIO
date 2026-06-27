import { motion } from "framer-motion";

import {
  FaShopify,
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaGitAlt,
} from "react-icons/fa";

import { SiTailwindcss, SiCanva } from "react-icons/si";

const skills = [
  {
    name: "Shopify Development",
    level: 95,
    icon: FaShopify,
    color: "text-green-400",
  },
  {
    name: "E-Commerce Store Setup",
    level: 92,
    icon: FaShopify,
    color: "text-emerald-400",
  },
  {
    name: "Theme Customization",
    level: 90,
    icon: FaShopify,
    color: "text-green-300",
  },
  {
    name: "HTML",
    level: 95,
    icon: FaHtml5,
    color: "text-orange-500",
  },
  {
    name: "Canva (Product Design)",
    level: 88,
    icon: SiCanva,
    color: "text-cyan-400",
  },
  {
    name: "Git & GitHub",
    level: 82,
    icon: FaGitAlt,
    color: "text-red-500",
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative overflow-hidden bg-[#030712] py-20 md:py-28"
    >
      {/* BACKGROUND */}
      <div className="absolute top-0 left-0 h-60 w-60 md:h-72 md:w-72 rounded-full bg-green-500/10 blur-[130px]" />
      <div className="absolute bottom-0 right-0 h-64 w-64 md:h-80 md:w-80 rounded-full bg-cyan-500/10 blur-[150px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">

        {/* HEADING */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <span className="inline-flex items-center rounded-full border border-green-500/30 bg-green-500/10 px-4 sm:px-5 py-2 text-xs sm:text-sm text-green-400 uppercase tracking-wider">
            SKILLS
          </span>

          <h2 className="mt-5 sm:mt-6 text-2xl sm:text-4xl md:text-5xl font-black text-white leading-tight">
            TECHNICAL &{" "}
            <span className="text-green-400">SHOPIFY EXPERTISE</span>
          </h2>

          <p className="mx-auto mt-5 sm:mt-6 max-w-3xl text-sm sm:text-base md:text-lg leading-7 sm:leading-8 text-slate-400">
            Specialized in Shopify store development, theme customization,
            product page optimization, and high-converting e-commerce UI design.
          </p>
        </motion.div>

        {/* SKILLS GRID */}
        <div className="mt-14 sm:mt-16 md:mt-20 grid gap-6 sm:gap-8 sm:grid-cols-2 lg:grid-cols-3">

          {skills.map((skill, index) => {
            const Icon = skill.icon;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                }}
                className="rounded-2xl sm:rounded-3xl border border-white/10 bg-white/5 p-5 sm:p-7 backdrop-blur-xl transition hover:-translate-y-2 hover:border-green-500/40"
              >
                {/* TOP */}
                <div className="flex items-center justify-between gap-4">

                  <div className="flex items-center gap-3 sm:gap-4">
                    <div className="rounded-xl sm:rounded-2xl bg-white/5 p-3 sm:p-4">
                      <Icon size={28} className={skill.color} />
                    </div>

                    <h3 className="text-base sm:text-lg md:text-xl font-bold text-white">
                      {skill.name}
                    </h3>
                  </div>

                  <span className="text-xs sm:text-sm font-semibold text-green-400">
                    {skill.level}%
                  </span>

                </div>

                {/* PROGRESS BAR */}
                <div className="mt-6 sm:mt-8 h-2.5 sm:h-3 overflow-hidden rounded-full bg-slate-800">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1 }}
                    className="h-full rounded-full bg-gradient-to-r from-green-500 to-cyan-400"
                  />
                </div>
              </motion.div>
            );
          })}

        </div>
      </div>
    </section>
  );
}