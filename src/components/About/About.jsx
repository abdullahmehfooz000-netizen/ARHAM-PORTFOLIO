import { motion } from "framer-motion";
import {
  HiSparkles,
  HiCode,
  HiLightningBolt,
  HiChip,
} from "react-icons/hi";

const skills = [
  "SHOPIFY STORE SETUP",
  "E-COMMERCE DEVELOPMENT",
  "THEME CUSTOMIZATION",
  "PRODUCT MANAGEMENT",
  "SHOPIFY LIQUID",
  "UI/UX DESIGN",
  "CONVERSION OPTIMIZATION",
  "RESPONSIVE DESIGN",
];

const stats = [
  { label: "STORES BUILT", value: "15+" },
  { label: "HAPPY CLIENTS", value: "15+" },
  { label: "EXPERIENCE", value: "1+ YEAR" },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative py-20 md:py-28 bg-[#030712] overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute -top-32 left-0 h-[300px] md:h-[400px] w-[300px] md:w-[400px] bg-blue-600/20 blur-[120px] md:blur-[150px]" />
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
            <HiSparkles />
            ABOUT ME
          </span>

          <h2 className="mt-6 text-3xl sm:text-4xl md:text-5xl font-black text-white uppercase">
            SHOPIFY DEVELOPER &{" "}
            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              E-COMMERCE SPECIALIST
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-sm sm:text-base text-slate-400 leading-7 sm:leading-8">
            I am a Shopify Developer and E-commerce Specialist focused on building
            high-converting online stores. I design and develop modern Shopify
            websites with clean UI, fast performance, and optimized user experience
            to help businesses grow online.
          </p>
        </motion.div>

        {/* GRID */}
        <div className="mt-14 md:mt-20 grid gap-10 md:gap-16 lg:grid-cols-2 items-center">

          {/* LEFT */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="space-y-6 md:space-y-8"
          >
            <div className="grid gap-4 md:gap-5">

              <div className="rounded-3xl border border-white/10 bg-white/5 p-5 md:p-6 backdrop-blur-xl">
                <div className="flex items-center gap-3">
                  <HiCode className="text-blue-400 text-2xl" />
                  <h3 className="text-white font-semibold text-base md:text-lg uppercase">
                    SHOPIFY STORE DEVELOPMENT
                  </h3>
                </div>
                <p className="mt-3 text-slate-400 text-sm leading-6 md:leading-7">
                  I build fully functional Shopify stores with custom themes,
                  product pages, and optimized checkout experience.
                </p>
              </div>

              <div className="rounded-3xl border border-white/10 bg-white/5 p-5 md:p-6 backdrop-blur-xl">
                <div className="flex items-center gap-3">
                  <HiLightningBolt className="text-cyan-400 text-2xl" />
                  <h3 className="text-white font-semibold text-base md:text-lg uppercase">
                    PERFORMANCE & CONVERSION FOCUSED
                  </h3>
                </div>
                <p className="mt-3 text-slate-400 text-sm leading-6 md:leading-7">
                  I optimize Shopify stores for speed, SEO, and high conversion
                  rates to maximize sales and user engagement.
                </p>
              </div>

              <div className="rounded-3xl border border-white/10 bg-white/5 p-5 md:p-6 backdrop-blur-xl">
                <div className="flex items-center gap-3">
                  <HiChip className="text-purple-400 text-2xl" />
                  <h3 className="text-white font-semibold text-base md:text-lg uppercase">
                    MODERN E-COMMERCE SOLUTIONS
                  </h3>
                </div>
                <p className="mt-3 text-slate-400 text-sm leading-6 md:leading-7">
                  I integrate Shopify apps, automation tools, and modern UI systems
                  to build scalable e-commerce solutions.
                </p>
              </div>

            </div>
          </motion.div>

          {/* RIGHT */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="space-y-8 md:space-y-10"
          >

            {/* STATS */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-5">

              {stats.map((item) => (
                <div
                  key={item.label}
                  className="rounded-3xl border border-white/10 bg-white/5 p-5 md:p-6 text-center backdrop-blur-xl"
                >
                  <h3 className="text-xl md:text-2xl font-black text-white uppercase">
                    {item.value}
                  </h3>
                  <p className="mt-2 text-xs text-slate-400 uppercase">
                    {item.label}
                  </p>
                </div>
              ))}

            </div>

            {/* SKILLS */}
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6 md:p-8 backdrop-blur-xl">

              <h3 className="text-white text-base md:text-lg font-semibold mb-4 md:mb-5 uppercase">
                SHOPIFY SKILLS
              </h3>

              <div className="flex flex-wrap gap-2 md:gap-3">

                {skills.map((skill, index) => (
                  <span
                    key={index}
                    className="rounded-full border border-white/10 bg-white/5 px-3 md:px-4 py-2 text-xs md:text-sm text-slate-300 hover:border-blue-500 hover:text-blue-300 transition uppercase"
                  >
                    {skill}
                  </span>
                ))}

              </div>

            </div>

          </motion.div>

        </div>

      </div>
    </section>
  );
}