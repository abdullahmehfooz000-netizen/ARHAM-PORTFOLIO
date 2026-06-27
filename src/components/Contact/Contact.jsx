import { motion } from "framer-motion";
import {
  HiMail,
  HiPhone,
  HiLocationMarker,
  HiOutlineSparkles,
} from "react-icons/hi";

export default function Contact() {
  return (
    <section
      id="contact"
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
            <HiOutlineSparkles />
            CONTACT
          </span>

          <h2 className="mt-6 text-3xl sm:text-4xl md:text-5xl font-black text-white uppercase">
            LET’S BUILD SOMETHING{" "}
            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              AMAZING
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-sm sm:text-base text-slate-400 leading-7 sm:leading-8 uppercase">
            HAVE A SHOPIFY STORE IDEA, E-COMMERCE PROJECT, OR FREELANCE WORK?
            FEEL FREE TO CONTACT ME ANYTIME.
          </p>
        </motion.div>

        {/* CONTENT GRID */}
        <div className="mt-14 md:mt-20 grid gap-10 md:gap-12 lg:grid-cols-2">

          {/* LEFT - INFO CARDS */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="space-y-5 md:space-y-6"
          >

            {/* EMAIL */}
            <div className="rounded-3xl border border-white/10 bg-white/5 p-5 md:p-6 backdrop-blur-xl">
              <div className="flex items-center gap-4">
                <div className="rounded-xl bg-blue-500/10 p-3">
                  <HiMail className="text-blue-400 text-2xl" />
                </div>
                <div>
                  <p className="text-slate-400 text-xs md:text-sm uppercase">EMAIL</p>
                  <h3 className="text-white font-semibold text-sm md:text-base">
                    arhamali1399@gmail.com
                  </h3>
                </div>
              </div>
            </div>

            {/* PHONE */}
            <div className="rounded-3xl border border-white/10 bg-white/5 p-5 md:p-6 backdrop-blur-xl">
              <div className="flex items-center gap-4">
                <div className="rounded-xl bg-cyan-500/10 p-3">
                  <HiPhone className="text-cyan-400 text-2xl" />
                </div>
                <div>
                  <p className="text-slate-400 text-xs md:text-sm uppercase">PHONE</p>
                  <h3 className="text-white font-semibold text-sm md:text-base">
                    923456495491
                  </h3>
                </div>
              </div>
            </div>

            {/* LOCATION */}
            <div className="rounded-3xl border border-white/10 bg-white/5 p-5 md:p-6 backdrop-blur-xl">
              <div className="flex items-center gap-4">
                <div className="rounded-xl bg-purple-500/10 p-3">
                  <HiLocationMarker className="text-purple-400 text-2xl" />
                </div>
                <div>
                  <p className="text-slate-400 text-xs md:text-sm uppercase">LOCATION</p>
                  <h3 className="text-white font-semibold text-sm md:text-base">
                    ISLAMABAD, PAKISTAN
                  </h3>
                </div>
              </div>
            </div>

          </motion.div>

          {/* RIGHT - STATUS BOX */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="flex items-center justify-center"
          >
            <div className="text-center px-4">
              <p className="text-lg md:text-xl font-semibold text-white uppercase">
                AVAILABLE FOR SHOPIFY FREELANCE WORK
              </p>

              <p className="mt-3 text-xs md:text-sm text-slate-400 uppercase">
                FAST RESPONSE • PROFESSIONAL SHOPIFY STORES • HIGH CONVERSION DESIGN
              </p>

              <div className="mt-6 inline-block rounded-full bg-green-500/10 px-5 py-2 text-green-400 text-xs md:text-sm uppercase">
                OPEN TO WORK
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}