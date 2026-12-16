
import { useState } from "react";
import { motion } from "framer-motion";
import { CalendarDays, MapPin, ArrowUpRight } from "lucide-react";

const events = [
  {
    category: "NETWORKING",
    title: "International Leaders' Gathering",
    date: "DATE TO BE ANNOUNCED",
    location: "Monaco",
    image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=900&q=85",
  },
  {
    category: "PRIVATE EVENT",
    title: "Executive & Investors Evening",
    date: "DATE TO BE ANNOUNCED",
    location: "French Riviera",
    image: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=900&q=85",
  },
];

export default function Events({ lang }) {
  const [selected, setSelected] = useState(null);

  return (
    <section id="events" className="section-padding bg-[#E8F77A] text-[#0B1D19]">
      <div className="container-width">
        <div className="text-center mb-14">
          <div className="w-14 h-[2px] bg-[#0B1D19] mx-auto mb-6" />

          <p className="text-[#0B1D19]/65 text-xs tracking-[.3em] uppercase font-bold">
            The club calendar
          </p>

          <h2 className="font-display text-5xl md:text-7xl text-[#0B1D19] mt-4">
            Moments that connect.
          </h2>

          <p className="text-[#0B1D19]/65 max-w-xl mx-auto mt-5 leading-7">
            Private gatherings, exclusive networking experiences and
            international business events.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {events.map((event, i) => (
            <motion.article
              key={event.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="bg-[#0B1D19] text-[#E8F77A] rounded-3xl overflow-hidden"
            >
              <div className="image-hover h-[300px] overflow-hidden">
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-7 md:p-9">
                <span className="text-[#E8F77A] text-xs font-bold tracking-[.2em]">
                  {event.category}
                </span>

                <h3 className="font-display text-3xl md:text-4xl text-[#E8F77A] mt-3">
                  {event.title}
                </h3>

                <div className="flex flex-wrap gap-5 mt-6 text-[#E8F77A]/65 text-xs">
                  <span>
                    <CalendarDays className="inline mr-2" size={15} />
                    {event.date}
                  </span>

                  <span>
                    <MapPin className="inline mr-2" size={15} />
                    {event.location}
                  </span>
                </div>

                <button
                  onClick={() => setSelected(event.title)}
                  className="mt-8 border-b border-[#E8F77A] pb-3 text-[#E8F77A] font-bold flex items-center gap-3 hover:opacity-70 transition"
                >
                  Reserve your place <ArrowUpRight size={18} />
                </button>
              </div>
            </motion.article>
          ))}
        </div>

        {selected && (
          <div className="fixed inset-0 z-[100] bg-[#0B1D19]/90 flex items-center justify-center p-5">
            <div className="bg-[#E8F77A] text-[#0B1D19] rounded-3xl p-8 max-w-md w-full relative">
              <button
                onClick={() => setSelected(null)}
                className="absolute top-5 right-6 text-2xl text-[#0B1D19] hover:opacity-60 transition"
              >
                ×
              </button>

              <h3 className="font-display text-3xl text-[#0B1D19] pr-6">
                Event reservation
              </h3>

              <p className="text-sm text-[#0B1D19]/65 mt-3">
                {selected}
              </p>

              <form
                className="mt-6 space-y-4"
                onSubmit={(e) => {
                  e.preventDefault();
                  alert("Demo only: connect event reservations to your backend.");
                  setSelected(null);
                }}
              >
                <input
                  required
                  placeholder="Full name"
                  className="w-full bg-[#0B1D19]/10 text-[#0B1D19] placeholder:text-[#0B1D19]/55 border border-[#0B1D19]/15 p-4 rounded-xl outline-none focus:border-[#0B1D19]"
                />

                <input
                  required
                  type="email"
                  placeholder="Email address"
                  className="w-full bg-[#0B1D19]/10 text-[#0B1D19] placeholder:text-[#0B1D19]/55 border border-[#0B1D19]/15 p-4 rounded-xl outline-none focus:border-[#0B1D19]"
                />

                <input
                  required
                  type="number"
                  min="1"
                  max="10"
                  placeholder="Number of guests"
                  className="w-full bg-[#0B1D19]/10 text-[#0B1D19] placeholder:text-[#0B1D19]/55 border border-[#0B1D19]/15 p-4 rounded-xl outline-none focus:border-[#0B1D19]"
                />

                <button className="w-full bg-[#0B1D19] text-[#E8F77A] p-4 rounded-full font-bold hover:opacity-80 transition">
                  Request reservation
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
