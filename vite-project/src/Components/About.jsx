
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export default function About({ lang }) {
  const fr = lang === "FR";

  return (
    <section
      id="about"
      className="section-padding bg-[#0B1D19] text-[#E8F77A] overflow-hidden"
    >
      <div className="container-width grid lg:grid-cols-2 gap-16 items-center">

        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -35 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >

          <div className="flex items-center gap-4 mb-7">

            <div className="w-14 h-[2px] bg-[#E8F77A]" />

            <span className="uppercase tracking-[.25em] text-[#E8F77A]/70 text-xs font-bold">
              {fr ? "Notre vision" : "Our vision"}
            </span>

          </div>

          <h2 className="font-display text-5xl md:text-7xl leading-[1.02] text-[#E8F77A]">

            {fr ? "Plus qu'un club." : "More than a"}

            <br />

            <span className="italic text-[#E8F77A]">
              {fr ? "un réseau." : "network."}
            </span>

          </h2>

          <p className="mt-8 text-[#E8F77A]/75 leading-8">
            {fr
              ? "Un cercle international privé conçu pour créer des relations significatives entre entrepreneurs, investisseurs, dirigeants et personnalités influentes."
              : "An international private business community created to bring together entrepreneurs, investors, CEOs and influential leaders from different industries."}
          </p>

          <p className="mt-5 text-[#E8F77A]/75 leading-8">
            {fr
              ? "Notre ambition est de favoriser les échanges, les partenariats stratégiques et les opportunités internationales dans un environnement exclusif."
              : "Our ambition is to encourage meaningful connections, strategic partnerships and international opportunities in an exclusive environment."}
          </p>

          <a
            href="#network"
            className="inline-flex items-center gap-3 mt-9 text-[#E8F77A] font-bold border-b border-[#E8F77A] pb-3 hover:opacity-70 transition"
          >
            {fr ? "Explorer notre réseau" : "Explore our network"}
            <ArrowUpRight size={18} />
          </a>

        </motion.div>

        {/* Right Image */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative"
        >

          <div className="image-hover overflow-hidden rounded-[28px] h-[500px] md:h-[620px]">

            <img
              src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1100&q=85"
              alt="Elegant international business gathering"
              className="w-full h-full object-cover"
            />

          </div>

          {/* Bottom Information Card */}
          <div className="absolute -bottom-7 -left-4 md:-left-10 bg-[#E8F77A] text-[#0B1D19] p-7 md:p-9 max-w-[260px]">

            <span className="text-[#0B1D19]/70 text-xs tracking-[.25em] uppercase font-bold">
              Based in Monaco
            </span>

            <p className="font-display text-3xl mt-3 leading-tight">
              A global perspective. A private connection.
            </p>

          </div>

        </motion.div>

      </div>
    </section>
  );
}
