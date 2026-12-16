
import { useState } from "react";
import { motion } from "framer-motion";
import { LockKeyhole, ArrowUpRight, UserRound, Crown } from "lucide-react";

export default function Membership({ lang }) {
  const [mode, setMode] = useState("apply");
  const fr = lang === "FR";

  const submit = (e) => {
    e.preventDefault();
    alert("Demo only: connect your membership backend to receive applications.");
  };

  return (
    <section id="membership" className="section-padding bg-[#0B1D19] text-[#E8F77A]">
      <div className="container-width">
        <div className="text-center max-w-3xl mx-auto">
          <div className="w-14 h-[2px] bg-[#E8F77A] mx-auto mb-6" />
          <p className="text-[#E8F77A] uppercase tracking-[.3em] text-xs font-bold">
            Exclusive access
          </p>
          <h2 className="font-display text-5xl md:text-7xl mt-5">
            {fr ? "Rejoignez le cercle." : "Enter the circle."}
          </h2>
          <p className="text-[#E8F77A]/60 leading-8 mt-6">
            {fr
              ? "Rejoignez une communauté internationale de dirigeants, entrepreneurs et investisseurs."
              : "Become part of an international community of entrepreneurs, executives, investors and business leaders."}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 mt-16 items-start">
          <div className="bg-[#E8F77A]/5 border border-[#E8F77A]/15 rounded-3xl p-8 md:p-12">
            <Crown className="text-[#E8F77A]" size={36} />
            <h3 className="font-display text-4xl mt-7">
              Private Membership
            </h3>
            <p className="text-[#E8F77A]/60 mt-4 leading-7">
              An exclusive membership experience with access to the club's
              international network, private gatherings and business opportunities.
            </p>

            <div className="w-full h-[1px] bg-[#E8F77A] my-8" />

            {[
              "Private international network",
              "Exclusive events and invitations",
              "Business introductions",
              "Member-only experiences",
              "Partnership opportunities",
            ].map((item) => (
              <div key={item} className="flex gap-3 py-3 border-b border-[#E8F77A]/10">
                <span className="text-[#E8F77A]">✦</span>
                <span className="text-sm text-[#E8F77A]/80">{item}</span>
              </div>
            ))}

            <p className="text-[#E8F77A] text-xs uppercase tracking-[.2em] mt-8">
              Annual membership
            </p>
            <p className="text-[#E8F77A]/55 text-sm mt-2">
              Membership fee and payment terms to be confirmed by the club.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-3 bg-[#E8F77A] text-[#0B1D19] rounded-full px-7 py-4 mt-7 font-bold text-sm hover:opacity-80 transition"
            >
              Enquire about membership <ArrowUpRight size={17} />
            </a>
          </div>

          <div className="bg-[#E8F77A] text-[#0B1D19] rounded-3xl p-8 md:p-12">
            <div className="flex gap-3 mb-9">
              <button
                onClick={() => setMode("apply")}
                className={`flex-1 py-3 rounded-full text-sm font-bold transition ${
                  mode === "apply"
                    ? "bg-[#0B1D19] text-[#E8F77A]"
                    : "bg-[#0B1D19]/10 text-[#0B1D19]"
                }`}
              >
                {fr ? "Candidature" : "Apply"}
              </button>

              <button
                onClick={() => setMode("login")}
                className={`flex-1 py-3 rounded-full text-sm font-bold transition ${
                  mode === "login"
                    ? "bg-[#0B1D19] text-[#E8F77A]"
                    : "bg-[#0B1D19]/10 text-[#0B1D19]"
                }`}
              >
                <LockKeyhole className="inline mr-2" size={15} />
                Member login
              </button>
            </div>

            <h3 className="font-display text-4xl mb-3">
              {mode === "apply"
                ? (fr ? "Demande d'adhésion" : "Membership application")
                : "Members area"}
            </h3>

            <p className="text-[#0B1D19]/65 text-sm mb-8">
              {mode === "apply"
                ? "Introduce yourself and tell us about your professional background."
                : "Access your private club account."}
            </p>

            <form onSubmit={submit} className="space-y-5">
              {mode === "apply" && (
                <input
                  required
                  placeholder="Full name"
                  className="w-full bg-[#0B1D19]/10 text-[#0B1D19] placeholder:text-[#0B1D19]/60 rounded-xl p-4 outline-none border border-[#0B1D19]/15 focus:border-[#0B1D19]"
                />
              )}

              <input
                required
                type="email"
                placeholder="Email address"
                className="w-full bg-[#0B1D19]/10 text-[#0B1D19] placeholder:text-[#0B1D19]/60 rounded-xl p-4 outline-none border border-[#0B1D19]/15 focus:border-[#0B1D19]"
              />

              {mode === "apply" ? (
                <>
                  <input
                    required
                    placeholder="Company / Organisation"
                    className="w-full bg-[#0B1D19]/10 text-[#0B1D19] placeholder:text-[#0B1D19]/60 rounded-xl p-4 outline-none border border-[#0B1D19]/15 focus:border-[#0B1D19]"
                  />

                  <select
                    required
                    defaultValue=""
                    className="w-full bg-[#0B1D19]/10 text-[#0B1D19] rounded-xl p-4 outline-none border border-[#0B1D19]/15 focus:border-[#0B1D19]"
                  >
                    <option value="">Select your industry</option>
                    <option>Entrepreneurship</option>
                    <option>Finance & Investment</option>
                    <option>Private Aviation</option>
                    <option>Luxury & Hospitality</option>
                    <option>Technology</option>
                    <option>Other</option>
                  </select>

                  <textarea
                    required
                    rows="4"
                    placeholder="Tell us about yourself..."
                    className="w-full bg-[#0B1D19]/10 text-[#0B1D19] placeholder:text-[#0B1D19]/60 rounded-xl p-4 outline-none resize-none border border-[#0B1D19]/15 focus:border-[#0B1D19]"
                  />
                </>
              ) : (
                <input
                  required
                  type="password"
                  placeholder="Password"
                  className="w-full bg-[#0B1D19]/10 text-[#0B1D19] placeholder:text-[#0B1D19]/60 rounded-xl p-4 outline-none border border-[#0B1D19]/15 focus:border-[#0B1D19]"
                />
              )}

              <button className="w-full bg-[#0B1D19] text-[#E8F77A] rounded-full py-4 font-bold hover:opacity-80 transition">
                {mode === "apply" ? "Submit application" : "Sign in"}
                <ArrowUpRight className="inline ml-2" size={17} />
              </button>
            </form>

            <p className="text-xs text-[#0B1D19]/60 mt-5">
              This is a frontend demo. Secure authentication, application storage
              and payment processing require backend integration.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
