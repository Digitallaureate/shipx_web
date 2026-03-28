import Image from "next/image";
import { site } from "@/config/site";

export async function generateStaticParams() {
  return site.servicesGrid.map((service) => ({
    id: service.id,
  }));
}


export default async function ServiceDetailPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;

    const serviceData = {
        international: {
            title: "Global Freight",
            banner: "/assets/slider/global_freight.jpg",
            sections: [
                {
                    subtitle: "International Export & Import",
                    image: "/assets/service/internation_export_banner.png",
                    description:
                        "ShipX provides end-to-end export and import solutions, ensuring smooth, compliant, and efficient movement of goods across international markets.",
                    points: [
                        "End-to-end shipment coordination",
                        "Export & import documentation handling",
                        "Customs compliance support",
                        "Air, sea & multimodal transport options",
                        "Reliable global partner network"
                    ],
                },
                {
                    subtitle: "Cross-Border Shipment",
                    image: "/assets/service/cross_border_banner.png",
                    description:
                        "Our cross-border shipment services simplify international trade with streamlined processes and dependable logistics execution.",
                    points: [
                        "Seamless two-way cross-border cargo movement across India, Nepal, Bangladesh, and Bhutan.",
                        "Complete regulatory and cross-border documentation support across all four countries.",
                        "Optimized transit routes to ensure faster, cost-efficient movement of cargo.",
                        "Real-time shipment tracking for end-to-end visibility and control.",
                        "Reduced delays through efficient coordination and faster border clearances.",
                    ],
                },
            ],
        },
        "custom-clearance": {
            title: "Courier Services",
            banner: "/assets/slider/courier_services.jpg",
            sections: [
                {
                    subtitle: "Domestic Courier",
                    image: "/assets/service/domestics_courier.png",
                    description:
                        "Our domestic courier services provide reliable door-to-door delivery across India with speed and accuracy.",
                    points: ["Nationwide pickup and delivery", "Express and standard delivery options", "Secure handling of documents and parcels", "Real-time shipment tracking", "Timely and reliable delivery"],
                },
                {
                    subtitle: "International Courier",
                    image: "/assets/service/international_courier.png",
                    description:
                        "We enable seamless international courier services, connecting you to global destinations through trusted carrier networks.",
                    points: ["Worldwide courier coverage", "Customs documentation assistance", "End-to-end shipment tracking", "Secure and compliant handling", "Fast and dependable international delivery"],
                }
            ],
        },
        "door-to-door": {
            title: "Domestic Logistics",
            banner: "/assets/slider/domestics_logistics.jpg",
            sections: [
                {
                    subtitle: "Domestic Bulk Cargo (FTL / PTL)",
                    image: "/assets/service/domestic_bulk_cargo.png",
                    description:
                        "We offer flexible Full Truck Load (FTL) and Part Truck Load (PTL) solutions to meet diverse shipment volumes and business needs.",
                    points: ["Full Truck Load (FTL) services", "Part Truck Load (PTL) services", "Optimized routing and transit planning", "Secure cargo handling", "Pan-India transportation coverage"],
                },
                {
                    subtitle: "Door-to-Door Delivery",
                    image: "/assets/service/door_to_door.png",
                    description:
                        "Our door-to-door delivery service ensures complete logistics coverage from pickup to final destination.",
                    points: ["End-to-end pickup and delivery", "Last-mile logistics support", "Real-time shipment tracking", "Safe and timely delivery", "Hassle-free logistics coordination"],
                },

            ],
        },
        "cross-border": {
            title: "Value-Added Services",
            banner: "/assets/slider/value_added_services.jpg",
            sections: [
                {
                    subtitle: "Customs Clearance - Sea & Air Ports",
                    image: "/assets/service/custom_clearence.png",
                    description:
                        "We manage customs clearance processes efficiently at major sea and air ports to ensure smooth import and export operations.",
                    points: ["Import & export documentation handling", "Customs compliance and regulatory support", "Clearance at sea and air ports", "Reduced clearance delays", "Experienced customs handling team"],
                },
                {
                    subtitle: "Warehousing & Distribution",
                    image: "/assets/service/Warehousing_distribution.png",
                    description:
                        "Our warehousing and distribution services provide secure storage and streamlined cargo movement across key locations.",
                    points: ["Secure and scalable storage solutions", "Inventory management support", "Efficient cargo handling", "Order fulfillment and distribution", "Optimized delivery timelines"],
                },

            ],
        },
        "domestic": {
            title: "Specialized Solutions",
            banner: "/assets/slider/special_service.jpg",
            sections: [
                {
                    subtitle: "Project & ODC Cargo",
                    image: "/assets/service/project_odc_cargo.png",
                    description:
                        "We handle project and Over-Dimensional Cargo (ODC) with detailed planning and specialized execution to ensure safe and efficient movement.",
                    points: ["Handling of over-dimensional and heavy cargo", "Route survey and movement planning", "Specialized equipment and transport", "Secure loading and unloading", "End-to-end project coordination"],
                },
                {
                    subtitle: "Supply Chain Consulting",
                    image: "/assets/service/supply_chain_consulting.png",
                    description:
                        "Our supply chain consulting services help businesses optimize logistics operations and improve overall efficiency.",
                    points: [
                        "Handling all export-import documentation including invoicing, COO, SAFTA, and regulatory paperwork.",
                         "Planning, scheduling, and executing shipments to ensure smooth and timely movement of cargo.",
                          "Managing AD Code registration along with Duty Drawback, RoSCTL, and RoDTEP license support.",
                           "Processing GR/IR clearances with banks and coordinating required financial documentation.",
                            "Ensuring full trade compliance with RBI and Customs regulations, with cargo insurance support when required."],
                },

            ],
        },
    };

    const service = serviceData[id as keyof typeof serviceData];

    if (!service) {
        return <div className="text-center py-16">Service not found</div>;
    }

    return (
        <>
            {/* Full-width Service Banner */}
            <div className="relative w-screen h-64 md:h-80 lg:h-96 left-1/2 right-1/2 -ml-[50vw] -mr-[50vw]">
                <Image
                    src={service.banner}
                    alt={service.title}
                    fill
                    className="object-cover"
                    priority
                />
                <div className="absolute inset-0 bg-black/30" />
                <div className="absolute inset-0 flex items-center justify-start px-6 md:px-16">
                    <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white">
                        {service.title}
                    </h1>
                </div>
            </div>

            {/* GRAY BACKGROUND */}
            <div className="bg-gray-100">
                <div className="mx-auto max-w-6xl px-4 py-16">

                    {/* WHITE CONTENT CARD */}
                    <div className="bg-white rounded-xl shadow-sm p-8 md:p-12">
                        {service.sections.map((section, index) => (
                            <div key={index} className="mb-16">
                                <h2 className="text-3xl font-bold mb-8 text-blue-600">
                                    {section.subtitle}
                                </h2>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
                                    {index % 2 === 0 ? (
                                        <>
                                            <Image
                                                src={section.image}
                                                alt={section.subtitle}
                                                width={500}
                                                height={400}
                                                className="rounded-lg object-cover"
                                            />
                                            <div>
                                                <p className="text-gray-600 mb-6">
                                                    {section.description}
                                                </p>
                                                <ul className="space-y-2">
                                                    {section.points.map((point, i) => (
                                                        <li
                                                            key={i}
                                                            className="text-gray-600"
                                                        >
                                                            • {point}
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        </>
                                    ) : (
                                        <>
                                            <div>
                                                <p className="text-gray-600 mb-6">
                                                    {section.description}
                                                </p>
                                                <ul className="space-y-2">
                                                    {section.points.map((point, i) => (
                                                        <li
                                                            key={i}
                                                            className="text-gray-600"
                                                        >
                                                            • {point}
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                            <Image
                                                src={section.image}
                                                alt={section.subtitle}
                                                width={500}
                                                height={400}
                                                className="rounded-lg object-cover"
                                            />
                                        </>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>

                </div>
            </div>
        </>
    );
}
