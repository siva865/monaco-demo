
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";

export default function Hero({ lang }) {
  const fr = lang === "FR";

  return (
    <section
      id="home"
      className="relative min-h-[760px] h-[100svh] bg-[#0B1D19] overflow-hidden text-[#E8F77A]"
    >
      {/* Background Image */}
      <img
        src="https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?auto=format&fit=crop&w=2200&q=90"
        className="absolute inset-0 w-full h-full object-cover opacity-40"
        alt="Luxury yacht on Mediterranean sea"
      />

      {/* Background Overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0B1D19] via-[#0B1D19]/75 to-transparent" />

      <div className="absolute inset-0 bg-gradient-to-t from-[#0B1D19] via-transparent to-[#0B1D19]/40" />

      {/* Hero Content */}
      <div className="container-width relative z-10 h-full flex items-center pt-24">

        <div className="max-w-4xl">

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >

            {/* Left Accent Line */}
            <div className="flex items-center gap-4 mb-8">

              <div className="w-14 h-[2px] bg-[#E8F77A]" />

              <span className="uppercase tracking-[.3em] text-[#E8F77A] text-xs font-bold">
                Monaco · Global Connections
              </span>

            </div>

            {/* Main Heading */}
            <h1 className="font-display text-6xl sm:text-7xl md:text-8xl lg:text-[110px] leading-[.92] tracking-tight text-[#E8F77A]">

              {fr ? "Là où les" : "Where"}

              <br />

              <span className="italic text-[#E8F77A]">
                {fr ? "leaders" : "leaders"}
              </span>

              <br />

              {fr ? "se rencontrent." : "connect."}

            </h1>

            {/* Description */}
            <p className="mt-9 text-[#E8F77A]/75 max-w-xl text-base md:text-lg leading-8">

              {fr
                ? "Un cercle privé international réunissant entrepreneurs, dirigeants, investisseurs et esprits visionnaires."
                : "An exclusive international circle bringing together entrepreneurs, CEOs, investors and visionary business leaders."}

            </p>

            {/* Buttons */}
            <div className="mt-10 flex flex-wrap gap-4">

              <a
                href="#membership"
                className="bg-[#E8F77A] text-[#0B1D19] px-8 py-4 rounded-full font-bold text-sm hover:opacity-80 transition"
              >
                {fr ? "Découvrir le club" : "Discover the club"}

                <ArrowUpRight
                  className="inline ml-3"
                  size={17}
                />
              </a>

              <a
                href="#about"
                className="border border-[#E8F77A]/50 text-[#E8F77A] px-8 py-4 rounded-full text-sm font-semibold hover:bg-[#E8F77A] hover:text-[#0B1D19] transition"
              >
                {fr ? "En savoir plus" : "Explore our vision"}
              </a>

            </div>

          </motion.div>

        </div>

      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 right-8 md:right-16 hidden md:flex items-center gap-3 text-xs tracking-widest uppercase text-[#E8F77A]/75">

        <ArrowDown size={17} className="text-[#E8F77A]" />

        Scroll to discover

      </div>

    </section>
  );
}
