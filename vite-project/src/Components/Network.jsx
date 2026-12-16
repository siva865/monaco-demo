
import { motion } from "framer-motion";
import { Globe2, Handshake, Building2, ArrowUpRight } from "lucide-react";

const benefits = [
  {
    icon: Globe2,
    title: "International Network",
    description: "Connect with entrepreneurs and business leaders across international markets.",
  },
  {
    icon: Handshake,
    title: "Strategic Partnerships",
    description: "Discover opportunities for collaboration and meaningful business relationships.",
  },
  {
    icon: Building2,
    title: "Business Community",
    description: "Engage with founders, CEOs, investors and professionals from diverse industries.",
  },
];

export default function Network({ lang }) {
  const fr = lang === "FR";

  return (
    <section
      id="network"
      className="section-padding bg-[#0B1D19] text-[#E8F77A] relative overflow-hidden"
    >
      <div className="absolute -right-40 -top-40 w-[550px] h-[550px] rounded-full border border-[#E8F77A]/10" />
      <div className="absolute -right-20 -top-20 w-[350px] h-[350px] rounded-full border border-[#E8F77A]/20" />

      <div className="container-width relative z-10">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <div className="w-14 h-[2px] bg-[#E8F77A] mb-6" />

            <p className="text-[#E8F77A] text-xs uppercase tracking-[.3em] font-bold">
              A global community
            </p>

            <h2 className="font-display text-5xl md:text-7xl mt-5 leading-tight">
              {fr ? "Des connexions" : "Connections"}
              <br />
              <span className="italic text-[#E8F77A]">
                {fr ? "qui comptent." : "that matter."}
              </span>
            </h2>

            <p className="text-[#E8F77A]/60 mt-7 leading-8 max-w-lg">
              An international community built around trust, shared ambitions,
              strategic relationships and exclusive experiences.
            </p>

            <a
              href="#contact"
              className="inline-flex gap-3 items-center mt-9 text-[#E8F77A] font-bold border-b border-[#E8F77A] pb-3 hover:opacity-70 transition"
            >
              Explore partnership opportunities
              <ArrowUpRight size={18} />
            </a>
          </div>

          <div className="space-y-4">
            {benefits.map((item, i) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.12 }}
                  className="border border-[#E8F77A]/15 rounded-2xl p-7 hover:bg-[#E8F77A]/5 transition"
                >
                  <div className="flex gap-5 items-start">
                    <div className="text-[#E8F77A]">
                      <Icon size={29} />
                    </div>

                    <div>
                      <h3 className="font-display text-3xl">
                        {item.title}
                      </h3>

                      <p className="text-[#E8F77A]/55 text-sm leading-7 mt-3">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        <div className="mt-20 border-t border-[#E8F77A]/15 pt-10">
          <p className="text-center uppercase tracking-[.3em] text-xs text-[#E8F77A]/40 mb-9">
            Partnerships & sponsors
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-7 text-center">
            {[
              "GLOBAL PARTNERS",
              "STRATEGIC ALLIANCES",
              "EVENT PARTNERS",
              "SPONSORS",
            ].map((x) => (
              <div
                key={x}
                className="text-[#E8F77A]/80 tracking-[.15em] text-xs font-bold"
              >
                {x}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
