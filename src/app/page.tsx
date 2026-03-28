import Image from "next/image";
import Link from "next/link";
import { site } from "@/config/site";
import { Clock, DollarSign, Plane, Shield } from "lucide-react";

const highlightCards = [
  {
    icon: Plane,
    title: "Global freight",
    description: "Air-ocean-road coordination with proactive tracking and visibility.",
  },
  {
    icon: Shield,
    title: "Customs & compliance",
    description: "In-house experts guide documents, licenses, and clearance workflows.",
  },
  {
    icon: DollarSign,
    title: "Competitive pricing",
    description: "Transparent quotes, optimization, and duty recovery to protect margin.",
  },
  {
    icon: Clock,
    title: "24/7 operations",
    description: "Dedicated teams monitor every shipment and share real-time alerts.",
  },
];

const processSteps = [
  {
    title: "Plan",
    description: "Detailed route planning, documentation, and risk mitigation.",
  },
  {
    title: "Move",
    description: "Operational execution with partner coordination and tracking.",
  },
  {
    title: "Deliver",
    description: "Final-mile fulfillment, proof of delivery, and post-delivery care.",
  },
];

export default function Home() {
  return (
    <main className="bg-gray-100 text-gray-900">
      <section
        className="relative min-h-[80vh] overflow-hidden bg-cover bg-[center_top_25%]"
        style={{ backgroundImage: "url(/assets/slider/global_freight.jpg)" }}
      >
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative mx-auto flex max-w-6xl flex-col gap-6 px-4 py-20 text-white">
          <p className="text-sm uppercase tracking-[0.5em] text-white/70">{site.name}</p>
          <h1 className="text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
            Freight, customs, and supply chain services that move with your business.
          </h1>
          <p className="max-w-3xl text-lg text-white/90">
            From cross-border freight and customs clearance to domestic logistics, we coordinate every touchpoint and keep you informed at every stage.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/services"
              className="inline-flex items-center justify-center rounded-full bg-[#2b2f8e] px-6 py-3 text-sm font-semibold uppercase tracking-wide text-white transition hover:bg-[#1f2362]"
            >
              View services
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full border border-white/60 px-6 py-3 text-sm font-semibold uppercase tracking-wide text-white transition hover:bg-white hover:text-[#1a1a1a]"
            >
              Talk to operations
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto -mt-12 max-w-6xl px-4 pb-16">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {highlightCards.map((card) => {
            const Icon = card.icon;
            return (
              <article
                key={card.title}
                className="rounded-3xl bg-white p-6 shadow-lg transition hover:-translate-y-1 hover:shadow-2xl"
              >
                <Icon size={28} className="text-[#2b2f8e]" />
                <h3 className="mt-4 text-xl font-semibold text-gray-900">{card.title}</h3>
                <p className="mt-3 text-sm text-gray-600">{card.description}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-6xl space-y-12 px-4">
          <div className="space-y-2 text-center">
            <p className="text-sm uppercase tracking-[0.4em] text-gray-400">Services</p>
            <h2 className="text-4xl font-bold text-gray-900">Designed for every lane of logistics</h2>
            <p className="text-gray-500">
              Choose from integrated services that eliminate friction so your cargo always keeps moving.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {site.servicesGrid.map((service) => (
              <Link
                key={service.id}
                href={`/services/${service.id}`}
                className="group flex overflow-hidden rounded-3xl border border-gray-200 bg-gradient-to-br from-white to-white shadow-lg transition hover:-translate-y-1 hover:shadow-2xl"
              >
                <div className="flex w-32 items-center justify-center bg-black/5 p-4">
                  <Image
                    src={service.image}
                    alt={service.title}
                    width={120}
                    height={120}
                    className="rounded-2xl object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <h3 className="text-2xl font-semibold text-gray-900">{service.title}</h3>
                  <p className="text-sm text-gray-500">
                    Learn more about {service.title.toLowerCase()}.
                  </p>
                </div>
              </Link>
            ))}
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {processSteps.map((step) => (
              <article key={step.title} className="rounded-3xl border border-gray-200 bg-gray-50 p-6">
                <h4 className="text-xl font-semibold text-gray-900">{step.title}</h4>
                <p className="mt-3 text-sm text-gray-600">{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
