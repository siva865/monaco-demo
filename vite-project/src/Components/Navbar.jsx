
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  ChevronDown,
  ArrowUpRight,
  Globe
} from "lucide-react";

export default function Navbar({ lang, setLang }) {
  const [open, setOpen] = useState(false);
  const [dropdown, setDropdown] = useState(false);
  const dropdownRef = useRef(null);

  const links = [
    ["Home", "#home"],
    ["About", "#about"],
    ["Membership", "#membership"],
    ["Events", "#events"],
    ["Our Network", "#network"],
    ["Aviation & Yachts", "#services"],
    ["Contact", "#contact"],
  ];

  const fr = lang === "FR";

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setDropdown(false);
      }
    };

    const handleScroll = () => {
      setDropdown(false);
    };

    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("scroll", handleScroll);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header className="fixed top-0 left-0 w-full z-50 px-2 md:px-3 pt-4">

      <nav className="max-w-[1550px] mx-auto rounded-full bg-[#0B1D19] text-[#E8F77A] shadow-xl px-4 md:px-5 py-5 flex items-center justify-between">

        {/* Center Navigation */}
        <div className="hidden xl:flex items-center justify-center flex-1 gap-5 2xl:gap-7">

          {links.slice(0, 3).map(([name, href]) => (
            <a
              key={name}
              href={href}
              className="text-sm 2xl:text-[15px] font-semibold whitespace-nowrap hover:opacity-70 transition"
            >
              {name}
            </a>
          ))}

          {/* Discover Dropdown */}
          <div className="relative" ref={dropdownRef}>

            <button
              onClick={() => setDropdown(!dropdown)}
              className="flex items-center gap-1.5 text-sm 2xl:text-[15px] font-semibold whitespace-nowrap hover:opacity-70 transition"
            >
              {fr ? "Découvrir" : "Discover"}

              <motion.span
                animate={{ rotate: dropdown ? 180 : 0 }}
                transition={{ duration: 0.2 }}
              >
                <ChevronDown size={16} />
              </motion.span>
            </button>

            <AnimatePresence>
              {dropdown && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ duration: 0.2 }}
                  className="absolute top-full left-0 mt-4 w-56 rounded-xl bg-[#0B1D19] text-[#E8F77A] p-2 shadow-2xl border border-[#E8F77A]/20"
                >

                  <a
                    href="#services"
                    onClick={() => setDropdown(false)}
                    className="block px-4 py-3 text-sm rounded-lg hover:bg-[#E8F77A]/10 transition"
                  >
                    Private Aviation
                  </a>

                  <a
                    href="#services"
                    onClick={() => setDropdown(false)}
                    className="block px-4 py-3 text-sm rounded-lg hover:bg-[#E8F77A]/10 transition"
                  >
                    Luxury Yachting
                  </a>

                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {links.slice(3).map(([name, href]) => (
            <a
              key={name}
              href={href}
              className="text-sm 2xl:text-[15px] font-semibold whitespace-nowrap hover:opacity-70 transition"
            >
              {name}
            </a>
          ))}

        </div>

        {/* Right Actions */}
        <div className="hidden xl:flex items-center gap-3 ml-3">

          <button
            onClick={() => setLang(fr ? "EN" : "FR")}
            className="flex items-center gap-1.5 text-sm font-bold hover:opacity-70 transition"
          >
            <Globe size={16} />
            {lang}
          </button>

          <a
            href="#membership"
            className="bg-[#E8F77A] text-[#0B1D19] rounded-full px-5 py-3 text-xs font-extrabold whitespace-nowrap hover:opacity-80 transition"
          >
            {fr ? "Devenir membre" : "Become a member"}
            <ArrowUpRight className="inline ml-1" size={15} />
          </a>

        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setOpen(!open)}
          className="xl:hidden p-2 text-[#E8F77A]"
          aria-label="Toggle navigation"
        >
          {open ? <X size={25} /> : <Menu size={25} />}
        </button>

      </nav>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="xl:hidden mt-2 rounded-2xl bg-[#0B1D19] text-[#E8F77A] p-5 shadow-xl border border-[#E8F77A]/20"
          >

            {links.map(([name, href]) => (
              <a
                key={name}
                href={href}
                onClick={() => setOpen(false)}
                className="block py-3.5 border-b border-[#E8F77A]/10 text-base font-semibold"
              >
                {name}
              </a>
            ))}

            <button
              onClick={() => setLang(fr ? "EN" : "FR")}
              className="mt-4 text-[#E8F77A] text-sm font-bold"
            >
              <Globe className="inline mr-2" size={16} />
              {fr ? "English" : "Français"}
            </button>

            <a
              href="#membership"
              onClick={() => setOpen(false)}
              className="mt-4 flex items-center justify-center gap-2 bg-[#E8F77A] text-[#0B1D19] rounded-full px-5 py-3.5 text-sm font-extrabold"
            >
              {fr ? "Devenir membre" : "Become a member"}
              <ArrowUpRight size={16} />
            </a>

          </motion.div>
        )}
      </AnimatePresence>

    </header>
  );
}
