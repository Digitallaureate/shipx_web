import Image from "next/image";
import { site } from "@/config/site";

export default function ServicesPage() {
  return (
    <>
      {/* Top banner - full width */}
      <div className="relative w-screen h-64 md:h-80 lg:h-96 left-1/2 right-1/2 -ml-[50vw] -mr-[50vw]">
        <Image
          src="/assets/service_top_bg.png"
          alt="Logistics Services"
          fill
          className="object-cover"
          priority
        />
      </div>

      {/* GRAY BACKGROUND SECTION */}
      <div className="bg-gray-100">
        <div className="mx-auto max-w-6xl px-4 py-16">
          
          {/* White card container */}
          <div className="bg-white rounded-xl shadow-sm p-8">
            <h2 className="text-3xl font-bold mb-12 text-black">Services</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {site.servicesGrid.map((service) => (
                <a
                  key={service.id}
                  href={`/services/${service.id}`}
                  className="relative group overflow-hidden rounded-lg h-64 cursor-pointer"
                >
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors" />
                  <h3 className="absolute bottom-4 left-4 text-white text-lg font-bold">
                    {service.title}
                  </h3>
                </a>
              ))}
            </div>
          </div>

        </div>
      </div>
    </>
  );
}
