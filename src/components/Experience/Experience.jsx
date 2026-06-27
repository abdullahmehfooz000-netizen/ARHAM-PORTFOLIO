import { motion } from "framer-motion";
import { HiCode, HiShoppingBag, HiGlobe } from "react-icons/hi";

const experiences = [
  {
    title: "SHOPIFY STORE DEVELOPER",
    company: "FREELANCE",
    duration: "2024 - PRESENT",
    icon: HiShoppingBag,
    color: "text-emerald-400",
    description:
      "BUILDING AND CUSTOMIZING HIGH-CONVERTING SHOPIFY STORES WITH MODERN THEMES, PRODUCT OPTIMIZATION, AND RESPONSIVE DESIGN TO HELP BRANDS SELL ONLINE EFFECTIVELY.",
  },
  {
    title: "SHOPIFY E-COMMERCE DEVELOPER",
    company: "FREELANCE PROJECTS",
    duration: "2024 - PRESENT",
    icon: HiCode,
    color: "text-blue-400",
    description:
      "DEVELOPING FULLY FUNCTIONAL SHOPIFY E-COMMERCE STORES WITH FOCUS ON UI/UX, PRODUCT STRUCTURE, CART FLOW, AND HIGH CONVERSION DESIGN.",
  },
  {
    title: "SHOPIFY STORE OPTIMIZATION SPECIALIST",
    company: "CLIENT PROJECTS",
    duration: "2024 - PRESENT",
    icon: HiGlobe,
    color: "text-cyan-400",
    description:
      "IMPROVING SHOPIFY STORE SPEED, SEO, MOBILE RESPONSIVENESS, AND USER EXPERIENCE TO INCREASE SALES AND CONVERSIONS.",
  },
];

const achievements = [
  {
    number: "15+",
    title: "SHOPIFY STORES BUILT",
  },
  {
    number: "10+",
    title: "HAPPY CLIENTS",
  },
  {
    number: "1+",
    title: "YEARS EXPERIENCE",
  },
  {
    number: "100%",
    title: "CLIENT SATISFACTION",
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative overflow-hidden bg-[#030712] py-28"
    >
      {/* BACKGROUND */}
      <div className="absolute left-0 top-20 h-80 w-80 rounded-full bg-blue-500/10 blur-[140px]" />
      <div className="absolute right-0 bottom-0 h-80 w-80 rounded-full bg-cyan-500/10 blur-[150px]" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">

        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <span className="rounded-full border border-blue-500/30 bg-blue-500/10 px-5 py-2 text-blue-400 uppercase">
            EXPERIENCE
          </span>

          <h2 className="mt-6 text-5xl font-black text-white uppercase">
            PROFESSIONAL SHOPIFY JOURNEY
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-400 uppercase">
            BUILDING HIGH-CONVERTING SHOPIFY STORES, CUSTOM THEMES, AND SCALABLE
            E-COMMERCE SOLUTIONS FOR MODERN BUSINESSES.
          </p>
        </motion.div>

        {/* TIMELINE */}
        <div className="relative mt-20">

          <div className="absolute left-5 top-0 h-full w-1 bg-blue-500/20 lg:left-1/2 lg:-translate-x-1/2" />

          {experiences.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className={`relative mb-16 flex ${
                  index % 2 === 0 ? "lg:justify-start" : "lg:justify-end"
                }`}
              >
                <div className="absolute left-2 top-10 h-7 w-7 rounded-full border-4 border-[#030712] bg-blue-500 lg:left-1/2 lg:-translate-x-1/2" />

                <div className="ml-14 w-full rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl transition hover:border-blue-500 lg:ml-0 lg:w-[46%]">

                  <div className="flex items-center gap-5">

                    <div className="rounded-2xl bg-white/5 p-4">
                      <Icon className={item.color} size={30} />
                    </div>

                    <div>
                      <h3 className="text-2xl font-bold text-white uppercase">
                        {item.title}
                      </h3>

                      <p className="text-blue-400 uppercase">
                        {item.company}
                      </p>
                    </div>

                  </div>

                  <div className="mt-6 inline-block rounded-full bg-blue-500/10 px-4 py-2 text-sm text-blue-300 uppercase">
                    {item.duration}
                  </div>

                  <p className="mt-6 leading-8 text-slate-400 uppercase">
                    {item.description}
                  </p>

                </div>
              </motion.div>
            );
          })}

        </div>

        {/* ACHIEVEMENTS */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-24 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {achievements.map((item, index) => (
            <div
              key={index}
              className="rounded-3xl border border-white/10 bg-white/5 p-8 text-center backdrop-blur-xl transition hover:-translate-y-2 hover:border-blue-500"
            >
              <h2 className="text-5xl font-black text-blue-400">
                {item.number}
              </h2>

              <p className="mt-4 text-slate-300 uppercase">
                {item.title}
              </p>
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}