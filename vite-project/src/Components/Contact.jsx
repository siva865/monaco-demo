
import { useState } from "react";
import { motion } from "framer-motion";

import {
  ArrowUpRight,
  Mail,
  MapPin,
  Send,
  Phone,
  Globe,
  Camera,
  CalendarDays,
  CheckCircle2,
} from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "Membership Enquiry",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const emailBody = `
Name: ${formData.name}
Email: ${formData.email}
Subject: ${formData.subject}

Message:
${formData.message}
    `;

    window.location.href = `mailto:contact@example.com?subject=${encodeURIComponent(
      formData.subject
    )}&body=${encodeURIComponent(emailBody)}`;

    setSubmitted(true);
  };

  const contactItems = [
    {
      icon: Mail,
      title: "Email",
      value: "contact@example.com",
      link: "mailto:contact@example.com",
    },
    {
      icon: Phone,
      title: "Telephone",
      value: "+377 00 000 000",
      link: "tel:+37700000000",
    },
    {
      icon: MapPin,
      title: "Location",
      value: "Monaco",
      link: "https://maps.google.com/?q=Monaco",
    },
  ];

  const socialItems = [
    {
      icon: Globe,
      label: "LinkedIn",
      link: "https://www.linkedin.com/",
    },
    {
      icon: Camera,
      label: "Instagram",
      link: "https://www.instagram.com/",
    },
  ];

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#0B1D19] px-6 py-24 text-[#E8F77A] md:px-12 lg:px-20"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-[450px] w-[450px] rounded-full border border-[#E8F77A]/10" />
      <div className="pointer-events-none absolute -right-20 -top-20 h-[300px] w-[300px] rounded-full border border-[#E8F77A]/10" />

      <div className="relative mx-auto max-w-7xl">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16 text-center"
        >
          <p className="mb-4 text-xs uppercase tracking-[0.35em] text-[#E8F77A]">
            Get In Touch
          </p>

          <h2 className="font-serif text-4xl leading-tight md:text-6xl">
            Begin a{" "}
            <span className="italic text-[#E8F77A]">
              Connection
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-[#E8F77A]/60 md:text-base">
            Discover new opportunities, build meaningful relationships and
            become part of an exclusive international network.
          </p>
        </motion.div>

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">

          {/* Left Side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="mb-3 text-xs uppercase tracking-[0.3em] text-[#E8F77A]">
              Contact Information
            </p>

            <h3 className="mb-8 font-serif text-3xl md:text-4xl">
              Let's make something
              <br />
              <span className="italic text-[#E8F77A]">
                exceptional.
              </span>
            </h3>

            {/* Contact Details */}
            <div className="space-y-7">
              {contactItems.map((item, index) => {
                const Icon = item.icon;

                return (
                  <a
                    key={index}
                    href={item.link}
                    target={
                      item.title === "Location" ? "_blank" : undefined
                    }
                    rel="noreferrer"
                    className="group flex items-center gap-5"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#E8F77A]/30 transition-all duration-300 group-hover:bg-[#E8F77A] group-hover:text-[#0B1D19]">
                      <Icon size={19} strokeWidth={1.5} />
                    </div>

                    <div>
                      <p className="mb-1 text-xs uppercase tracking-widest text-[#E8F77A]/40">
                        {item.title}
                      </p>

                      <p className="text-sm transition-colors group-hover:text-[#E8F77A]">
                        {item.value}
                      </p>
                    </div>

                    <ArrowUpRight
                      size={16}
                      className="ml-auto text-[#E8F77A]/30 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#E8F77A]"
                    />
                  </a>
                );
              })}
            </div>

            {/* Social Links */}
            <div className="mt-12 border-t border-[#E8F77A]/10 pt-8">
              <p className="mb-5 text-xs uppercase tracking-[0.25em] text-[#E8F77A]/40">
                Connect With Us
              </p>

              <div className="flex flex-wrap gap-3">
                {socialItems.map((item, index) => {
                  const Icon = item.icon;

                  return (
                    <a
                      key={index}
                      href={item.link}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-3 rounded-full border border-[#E8F77A]/15 px-5 py-3 text-sm transition-all duration-300 hover:border-[#E8F77A] hover:bg-[#E8F77A] hover:text-[#0B1D19]"
                    >
                      <Icon size={17} />
                      {item.label}
                      <ArrowUpRight size={14} />
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Additional Links */}
            <div className="mt-10 grid grid-cols-2 gap-4">
              <div className="rounded-xl border border-[#E8F77A]/10 bg-[#E8F77A]/[0.03] p-5">
                <CalendarDays
                  className="mb-4 text-[#E8F77A]"
                  size={22}
                />

                <p className="font-serif text-lg">
                  Private Events
                </p>

                <p className="mt-2 text-xs leading-5 text-[#E8F77A]/40">
                  Exclusive gatherings and international experiences.
                </p>
              </div>

              <div className="rounded-xl border border-[#E8F77A]/10 bg-[#E8F77A]/[0.03] p-5">
                <Globe
                  className="mb-4 text-[#E8F77A]"
                  size={22}
                />

                <p className="font-serif text-lg">
                  Global Network
                </p>

                <p className="mt-2 text-xs leading-5 text-[#E8F77A]/40">
                  Connect with distinguished business leaders worldwide.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Side - Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="rounded-2xl border border-[#E8F77A]/10 bg-[#E8F77A]/[0.04] p-6 md:p-10"
          >
            <p className="mb-3 text-xs uppercase tracking-[0.25em] text-[#E8F77A]">
              Send an Enquiry
            </p>

            <h3 className="mb-8 font-serif text-3xl">
              Let's talk.
            </h3>

            {submitted ? (
              <div className="flex min-h-[300px] flex-col items-center justify-center text-center">
                <CheckCircle2
                  size={48}
                  className="mb-5 text-[#E8F77A]"
                />

                <h4 className="font-serif text-2xl">
                  Thank You
                </h4>

                <p className="mt-3 text-sm text-[#E8F77A]/50">
                  Your email application is ready to be sent.
                </p>

                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-6 text-sm text-[#E8F77A] underline underline-offset-4"
                >
                  Send another enquiry
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="space-y-6"
              >
                {/* Name */}
                <div>
                  <label className="mb-2 block text-xs uppercase tracking-widest text-[#E8F77A]/50">
                    Your Name
                  </label>

                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    required
                    className="w-full border-b border-[#E8F77A]/20 bg-transparent py-3 text-sm text-[#E8F77A] outline-none transition-colors placeholder:text-[#E8F77A]/25 focus:border-[#E8F77A]"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="mb-2 block text-xs uppercase tracking-widest text-[#E8F77A]/50">
                    Email Address
                  </label>

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    required
                    className="w-full border-b border-[#E8F77A]/20 bg-transparent py-3 text-sm text-[#E8F77A] outline-none transition-colors placeholder:text-[#E8F77A]/25 focus:border-[#E8F77A]"
                  />
                </div>

                {/* Subject */}
                <div>
                  <label className="mb-2 block text-xs uppercase tracking-widest text-[#E8F77A]/50">
                    Subject
                  </label>

                  <select
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full border-b border-[#E8F77A]/20 bg-[#0B1D19] py-3 text-sm text-[#E8F77A] outline-none focus:border-[#E8F77A]"
                  >
                    <option>Membership Enquiry</option>
                    <option>Private Aviation</option>
                    <option>Luxury Yacht Brokerage</option>
                    <option>Business Partnership</option>
                    <option>Events & Reservations</option>
                    <option>Other Enquiry</option>
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label className="mb-2 block text-xs uppercase tracking-widest text-[#E8F77A]/50">
                    Your Message
                  </label>

                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="4"
                    placeholder="Tell us how we can assist you..."
                    required
                    className="w-full resize-none border-b border-[#E8F77A]/20 bg-transparent py-3 text-sm text-[#E8F77A] outline-none transition-colors placeholder:text-[#E8F77A]/25 focus:border-[#E8F77A]"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="group flex w-full items-center justify-center gap-3 bg-[#E8F77A] px-6 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#0B1D19] transition-all duration-300 hover:opacity-80"
                >
                  Send Enquiry

                  <Send
                    size={16}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </button>

                <p className="text-center text-[11px] leading-5 text-[#E8F77A]/30">
                  Your information will be treated with complete
                  confidentiality.
                </p>
              </form>
            )}
          </motion.div>
        </div>

        {/* Footer */}
        <div className="mt-24 border-t border-[#E8F77A]/10 pt-8">
          <div className="flex flex-col items-center justify-between gap-5 text-center md:flex-row md:text-left">
            <a href="#" className="font-serif text-2xl tracking-wide">
              INTERNATIONAL
              <span className="ml-2 text-[#E8F77A]">
                CLUB.
              </span>
            </a>

            <p className="text-xs text-[#E8F77A]/40">
              © {new Date().getFullYear()} International Business Club. All
              rights reserved.
            </p>

            <a
              href="#home"
              className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#E8F77A] transition-colors hover:opacity-60"
            >
              Back to Top
              <ArrowUpRight size={15} />
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
