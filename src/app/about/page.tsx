import Image from "next/image";
import Link from "next/link";
import { site } from "@/config/site";

const stats = [
  { value: "15+", label: "Years in industry" },
  { value: "120+", label: "Global partnerships" },
  { value: "10K+", label: "Shipments handled" },
];

const pillars = [
  {
    title: "Reliability",
    copy:
      "Dedicated operations teams, live tracking, and proactive alerts keep your cargo on schedule.",
  },
  {
    title: "Compliance",
    copy:
      "In-house customs experts ensure documentation, licensing, and duties are correctly managed everywhere we operate.",
  },
  {
    title: "Partnership",
    copy:
      "We collaborate with your teams to shape long-term supply chain strategies and respond to peak demand quickly.",
  },
];

export default function AboutPage() {
  return (
    <main className="bg-[#f4f6fb] text-gray-900">
      <section
        className="relative min-h-[80vh] overflow-hidden bg-cover bg-center"

        style={{ backgroundImage: "url(/assets/slider/value_added_services.jpg)" }}
      >
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative mx-auto flex h-full max-w-6xl flex-col justify-center px-6 py-20 text-white">
          <p className="text-sm uppercase tracking-[0.5em] text-white/60">{site.tagline}</p>
          <h1 className="mt-4 text-4xl font-bold leading-tight md:text-5xl lg:text-6xl">
            End-to-end logistics that move with you.
          </h1>
          <p className="mt-3 max-w-3xl text-base text-white/80">
            ShipX Cargo Logistics designs freight, customs, and warehousing programs that combine Indian
            precision with global scale. From door-to-door shipments to supply chain consulting, we
            keep every movement transparent.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-20 pt-12">
        <div className="grid gap-10 rounded-3xl bg-white p-8 text-gray-900 shadow-xl lg:grid-cols-[1fr_1fr]">
          <div className="space-y-6">
            <p className="text-sm uppercase tracking-[0.4em] text-gray-400">Our Story</p>
            <h2 className="text-3xl font-semibold">Built on trust, driven by outcomes.</h2>
            <p className="text-gray-600">
              ShipX Cargo Logistics partners with merchants, e-commerce brands, and manufacturing supply chains
              to ensure rapid, secure, and compliant movement across continents. Our Gurgaon-based headquarters
              unites customs experts, freight planners, and regional account leads so you always have a single
              point of contact.
            </p>
            <div className="grid gap-6 sm:grid-cols-3">
              {stats.map((stat) => (
                <article key={stat.label} className="space-y-1 text-center">
                  <p className="text-3xl font-bold text-[#2b2f8e]">{stat.value}</p>
                  <p className="text-sm uppercase tracking-[0.2em] text-gray-400">{stat.label}</p>
                </article>
              ))}
            </div>
            <Link
              href="/services"
              className="inline-flex items-center justify-center rounded-full bg-[#2b2f8e] px-6 py-3 text-sm font-semibold uppercase tracking-wider text-white transition hover:bg-[#1a1a1a]"
            >
              Explore services
            </Link>
          </div>
          <div className="space-y-6 rounded-3xl border border-gray-200 bg-[#eef2fb] p-6">
            <h3 className="text-xl font-semibold text-gray-900">What guides us</h3>
            <div className="space-y-4">
              {pillars.map((pillar) => (
                <article key={pillar.title} className="rounded-2xl bg-white p-5 shadow-sm">
                  <h4 className="text-lg font-semibold text-gray-900">{pillar.title}</h4>
                  <p className="mt-2 text-sm text-gray-600">{pillar.copy}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl bg-white p-8 shadow-xl">
            <p className="text-sm uppercase tracking-[0.4em] text-gray-400">Commitment</p>
            <h2 className="mt-3 text-3xl font-semibold text-gray-900">Transparent partnerships</h2>
            <p className="mt-4 text-gray-600">
              We publish clear KPIs, hold weekly syncs, and embed our ops team inside your workflows where
              needed. Every shipment gets documented with photos, digital signatures, and compliance records
              for audit-friendly reporting.
            </p>
          </div>
          <div className="rounded-3xl bg-white p-6 shadow-xl">
            <div className="relative h-[34rem] w-full overflow-hidden rounded-3xl shadow-lg">
              <Image
                src="/assets/slider/global_freight.jpg"
                alt="Global logistics operations"
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 50vw, 100vw"
              />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
