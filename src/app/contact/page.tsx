import Link from "next/link";
import { site } from "@/config/site";
import { PhoneCall, Mail } from "lucide-react";

const contactItems = [
  {
    label: "Call Us",
    value: site.phone,
    href: `tel:${site.phone}`,
    icon: <PhoneCall size={22} />,
  },
  {
    label: "Send us mail",
    value: site.email,
    href: `mailto:${site.email}`,
    icon: <Mail size={22} />,
  },
];

export default function ContactPage() {
  return (
    <main className="bg-[#f3f4f6] text-gray-900">
      <section
        className="relative min-h-[80vh] overflow-hidden bg-cover bg-center"
        style={{
          backgroundImage: "url(/assets/slider/global_freight.jpg)",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
        <div className="relative mx-auto flex h-full max-w-6xl flex-col justify-center px-6 py-24 text-white">
          <p className="text-sm uppercase tracking-[0.5em] text-white/60">Contact</p>
          <h1 className="text-4xl font-bold leading-tight md:text-5xl lg:text-6xl">
            Contact ShipX Cargo Logistics
          </h1>
          <p className="max-w-3xl text-lg text-white/80">
            Tell us about your freight, customs, or warehousing requirement and we will coordinate
            a tailored response from our operations team within one business day.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-16 pt-10">
        <div className="grid gap-10 rounded-3xl bg-white p-8 shadow-xl lg:grid-cols-[1.2fr_1fr]">
          <div className="space-y-6">
            <div>
              <h2 className="text-3xl font-semibold text-gray-900">Get in Touch</h2>
              <p className="mt-3 text-gray-500">
                Partner with us for transparent logistics tracking, compliance support, and
                reliable handling across borders. We are ready to answer every question.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {contactItems.map((item) => (
                <article
                  key={item.label}
                  className="flex items-start gap-3 rounded-2xl border border-gray-200 bg-gray-50 p-4"
                >
                  <div className="text-[#2b2f8e]">{item.icon}</div>
                  <div>
                    <p className="text-xs uppercase text-gray-400">{item.label}</p>
                    <a
                      href={item.href}
                      className="text-lg font-semibold text-gray-900 hover:text-[#1a89c7]"
                    >
                      {item.value}
                    </a>
                  </div>
                </article>
              ))}
            </div>

            <div className="rounded-2xl border border-dashed border-gray-200 bg-white p-6">
              <h3 className="text-lg font-semibold text-gray-900">Offices</h3>
              <p className="mt-2 text-sm text-gray-500">{site.address.registered}</p>
              <p className="mt-1 text-sm text-gray-500">{site.address.regional}</p>
            </div>
          </div>

          <form className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-sm font-semibold text-gray-700">
                First Name
                <input
                  className="mt-1 w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-700 focus:border-[#2b2f8e] focus:outline-none"
                  placeholder="John"
                  name="firstName"
                />
              </label>
              <label className="block text-sm font-semibold text-gray-700">
                Last Name
                <input
                  className="mt-1 w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-700 focus:border-[#2b2f8e] focus:outline-none"
                  placeholder="Doe"
                  name="lastName"
                />
              </label>
            </div>

            <label className="block text-sm font-semibold text-gray-700">
              Phone Number
              <input
                className="mt-1 w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-700 focus:border-[#2b2f8e] focus:outline-none"
                placeholder="+91..."
                name="phone"
              />
            </label>

            <label className="block text-sm font-semibold text-gray-700">
              Email
              <input
                className="mt-1 w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-700 focus:border-[#2b2f8e] focus:outline-none"
                placeholder="you@company.com"
                name="email"
              />
            </label>

            <label className="block text-sm font-semibold text-gray-700">
              Message
              <textarea
                className="mt-1 h-32 w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-700 focus:border-[#2b2f8e] focus:outline-none"
                placeholder="Tell us about your logistics requirement..."
                name="message"
              />
            </label>

            <button
              type="submit"
              className="mt-3 w-full rounded-2xl bg-[#2b2f8e] px-6 py-3 text-sm font-semibold uppercase tracking-widest text-white transition hover:bg-[#1a1a1a]"
            >
              Submit Request
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
