
import { useState } from "react";
import { motion } from "framer-motion";
import { MessageCircle, ArrowUp } from "lucide-react";
import Navbar from "./Components/Navbar";
import Hero from "./Components/Hero";
import About from "./Components/About";
import Membership from "./Components/membership";
import Services from "./Components/Service";
import Events from "./Components/Events";
import Network from "./Components/Network";
import Contact from "./Components/Contact";

export default function App() {
  const [lang, setLang] = useState("EN");

  return (
    <main className="overflow-hidden">
      <Navbar lang={lang} setLang={setLang} />

      <Hero lang={lang} />
      <About lang={lang} />
      <Membership lang={lang} />
      <Services lang={lang} />
      <Events lang={lang} />
      <Network lang={lang} />
      <Contact lang={lang} />

      {/* Floating WhatsApp / enquiry button */}
      <motion.a
        href="#contact"
        aria-label="Contact the club"
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-6 right-5 md:right-8 z-40 w-14 h-14 md:w-[68px] md:h-[68px] rounded-2xl bg-[#E8F77A] text-[#0B1D19] shadow-2xl flex items-center justify-center hover:opacity-80 transition"
      >
        <MessageCircle size={27} />
      </motion.a>

      {/* Back to top */}
      <motion.a
        href="#home"
        whileHover={{ y: -5 }}
        aria-label="Back to top"
        className="fixed bottom-6 left-5 z-40 w-11 h-11 rounded-full bg-[#E8F77A] text-[#0B1D19] shadow-xl flex items-center justify-center hover:opacity-80 transition"
      >
        <ArrowUp size={19} />
      </motion.a>
    </main>
  );
}
