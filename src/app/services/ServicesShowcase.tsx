"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const SERVICES = [
  { id: "international", label: "International Export/Import" },
  { id: "custom-clearance", label: "Custom Clearance" },
  { id: "door-to-door", label: "Door to Door Delivery" },
  { id: "cross-border", label: "Cross Border Services" },
  { id: "domestic", label: "Domestic Services Pan India" },
  { id: "warehousing", label: "Warehousing and Distribution" },
  { id: "consultancy", label: "Logistics Consultancy" },
];

export default function ServicesShowcase() {
  const [active, setActive] = useState<string>(SERVICES[0].id);

  // ? Sync active service with URL hash (#custom-clearance etc.)
  useEffect(() => {
    const applyHash = () => {
      const hash = window.location.hash?.replace("#", "");
      if (!hash) return;

      const exists = SERVICES.some((s) => s.id === hash);
      if (exists) setActive(hash);
    };

    applyHash();
    window.addEventListener("hashchange", applyHash);
    return () => window.removeEventListener("hashchange", applyHash);
  }, []);

  const activeLabel = SERVICES.find((s) => s.id === active)?.label ?? "";

  return (
    <section className="w-full">
      {/* Banner area */}
      <div className="relative overflow-hidden bg-white">
        <div className="mx-auto max-w-7xl px-0">
          <div className="grid grid-cols-12">
            {/* Left image strip (rail) */}
            <div className="col-span-4 hidden md:block">
              <div className="relative h-[420px] w-full">
                <Image
                  src="/assets/service_top_bg.png"
                  alt="Rail logistics"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>

            {/* Middle: service menu */}
            <div className="col-span-12 md:col-span-3 bg-[#2b2f8e] text-white">
              <div className="px-6 py-8">
                <h2 className="text-lg font-semibold">Our Services</h2>
              </div>

              <ul className="divide-y divide-white/15">
                {SERVICES.map((item) => {
                  const isActive = item.id === active;

                  return (
                    <li key={item.id}>
                      <button
                        onClick={() => {
                          setActive(item.id);

                          // ? Update URL hash
                          window.history.replaceState(
                            null,
                            "",
                            `/services#${item.id}`
                          );

                          // ? Smooth scroll to the section
                          const el = document.getElementById(item.id);
                          el?.scrollIntoView({
                            behavior: "smooth",
                            block: "start",
                          });
                        }}
                        className={[
                          "w-full text-left px-6 py-4 text-sm md:text-base",
                          "hover:bg-white/10 transition",
                          isActive ? "bg-white/10" : "",
                        ].join(" ")}
                      >
                        {item.label}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Right image collage */}
            <div className="col-span-12 md:col-span-5">
              <div className="grid grid-cols-12 gap-0">
                <div className="col-span-8">
                  <div className="relative h-[420px] w-full">
                    <Image
                      src="/assets/service_top_bg.png"
                      alt="Air freight"
                      fill
                      className="object-cover"
                      priority
                    />
                  </div>
                </div>
                <div className="col-span-4">
                  <div className="relative h-[420px] w-full">
                    <Image
                      src="/assets/service_top_bg.png"
                      alt="Warehouse"
                      fill
                      className="object-cover"
                      priority
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Selected service below banner */}
          <div className="mx-auto max-w-7xl px-6 py-8">
            <h3 className="text-2xl font-bold">{activeLabel}</h3>
            <p className="mt-2 text-gray-600">
              Share your requirement and we?ll propose the best route, timeline,
              and pricing.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
