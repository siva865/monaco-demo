
import { motion } from "framer-motion";
import { ArrowUpRight, Plane, Ship } from "lucide-react";

const services = [
  {
    number: "01",
    title: "Private Aviation",
    subtitle: "A world without boundaries",
    description: "Discover tailored private aviation and aircraft brokerage services for a more personal way to travel.",
    image: "https://images.unsplash.com/photo-1540962351504-03099e0a754b?auto=format&fit=crop&w=1200&q=85",
    icon: Plane,
  },
  {
    number: "02",
    title: "Luxury Yachting",
    subtitle: "Beyond the ordinary",
    description: "Explore exceptional yacht opportunities and personalised brokerage experiences across international destinations.",
    image: "https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?auto=format&fit=crop&w=1200&q=85",
    icon: Ship,
  },
];

export default function Services({ lang }) {
  const fr = lang === "FR";

  return (
    <section id="services" className="section-padding bg-[#E9E6DD]">
      <div className="container-width">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <div className="gold-line mb-6"/>
            <p className="uppercase text-xs tracking-[.3em] text-muted font-bold">
              Beyond business
            </p>
            <h2 className="font-display text-5xl md:text-7xl text-forest mt-4">
              {fr ? "Des expériences" : "A world of"}
              <br/><span className="italic text-gold">
                {fr ? "exceptionnelles." : "possibilities."}
              </span>
            </h2>
          </div>
          <p className="max-w-sm text-muted leading-7">
            Personalised access to the world of private aviation and luxury yachting.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-7">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <motion.article key={service.number}
                initial={{opacity:0, y:40}}
                whileInView={{opacity:1, y:0}}
                viewport={{once:true}}
                transition={{delay:i*.15}}
                className="bg-white rounded-[28px] p-4 md:p-6">
                <div className="image-hover relative overflow-hidden rounded-[22px] h-[330px] md:h-[440px]">
                  <img src={service.image} alt={service.title}
                    className="w-full h-full object-cover"/>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"/>
                  <span className="absolute top-6 left-6 text-white text-xs tracking-widest">
                    {service.number} / 02
                  </span>
                  <Icon className="absolute bottom-6 right-6 text-white" size={32}/>
                </div>

                <div className="pt-7 pb-4">
                  <p className="text-gold uppercase text-xs tracking-[.25em] font-bold">
                    {service.subtitle}
                  </p>
                  <h3 className="font-display text-4xl md:text-5xl text-forest mt-3">
                    {service.title}
                  </h3>
                  <p className="text-muted text-sm leading-7 mt-4 max-w-lg">
                    {service.description}
                  </p>
                  <a href="#contact"
                    className="inline-flex items-center gap-3 mt-7 text-forest font-bold border-b border-forest pb-3">
                    {fr ? "En savoir plus" : "Enquire now"}
                    <ArrowUpRight size={18}/>
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
