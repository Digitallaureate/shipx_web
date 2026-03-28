"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { site } from "@/config/site";
import { Facebook, Linkedin, Instagram, MapPin, X } from "lucide-react";
import { useState } from "react";

export default function Footer() {
    const pathname = usePathname();
    const [showMap, setShowMap] = useState(false);
    const [selectedAddress, setSelectedAddress] = useState<"registered" | "regional" | null>(null);

    // Helper: check if link is active
    const isActive = (href: string) => {
        if (href === "/") return pathname === "/";
        return pathname.startsWith(href);
    };

    // Helper: link styling
    const linkClass = (href: string) => {
        return `transition-colors ${
            isActive(href) ? "text-[#1a89c7]" : "text-gray-300 hover:text-[#1a89c7]"
        }`;
    };

    const handleAddressClick = (type: "registered" | "regional") => {
        setSelectedAddress(type);
        setShowMap(true);
    };

    return (
        <>
            <footer className="bg-gradient-to-b from-[#242424] to-[#1a1a1a] text-white">
                {/* Main footer */}
                <div className="mx-auto max-w-7xl px-6 py-14">
                    <div className="grid gap-10 md:grid-cols-5">
                        {/* Links */}
                        <div>
                            <h3 className="mb-5 text-lg font-semibold">Links</h3>
                            <ul className="space-y-3 text-sm">
                                {[
                                    { label: "Home", href: "/" },
                                    { label: "Services", href: "/services" },
                                    { label: "About", href: "/about" },
                                    { label: "Contact", href: "/contact" },
                                ].map((item) => (
                                    <li key={item.label} className="flex items-center gap-2">
                                        <span className="text-lg">{">"}</span>
                                        <Link href={item.href} className={linkClass(item.href)}>
                                            {item.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Services */}
                        <div>
                            <h3 className="mb-5 text-lg font-semibold">Our Services</h3>
                            <ul className="space-y-3 text-sm">
                                {site.servicesGrid.slice(0, 4).map((service) => (
                                    <li key={service.id} className="flex items-center gap-2">
                                        <span className="text-lg">{">"}</span>
                                        <Link
                                            href={`/services/${service.id}`}
                                            className={linkClass(`/services/${service.id}`)}
                                        >
                                            {service.title}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Social */}
                        <div>
                            <h3 className="mb-5 text-lg font-semibold">Follow Us</h3>
                            <div className="flex items-center gap-4">
                                <a
                                    href="https://www.linkedin.com/company/shipx-cargo-logistics-pvt-ltd/"
                                    className="flex h-11 w-11 items-center justify-center rounded-full bg-[#0a66c2] hover:opacity-80 transition-opacity"
                                >
                                    <Linkedin size={18} />
                                </a>

                                <a
                                    href="https://www.instagram.com/shipx_official/"
                                    className="flex h-11 w-11 items-center justify-center rounded-full bg-[#E4405F] hover:opacity-80 transition-opacity"
                                >
                                    <Instagram size={18} />
                                </a>
                            </div>
                        </div>

                        {/* Contact */}
                        <div>
                            <h3 className="mb-5 text-lg font-semibold">Get In Touch</h3>
                            <div className="space-y-3 text-sm text-gray-300">
                                <p>
                                    <span className="font-semibold text-white">Email:</span>{" "}
                                    <a
                                        href="mailto:ops@shipxcargo.in"
                                        className="hover:text-[#1a89c7] transition-colors"
                                    >
                                        ops@shipxcargo.in
                                    </a>
                                </p>
                                <p>
                                    <span className="font-semibold text-white">Phone:</span>{" "}
                                    <a
                                        href="tel:+919211372239"
                                        className="hover:text-[#0d5a9e] transition-colors"
                                    >
                                        +91 92113 72239
                                    </a>
                                </p>
                            </div>
                        </div>

                        {/* Address */}
                        <div>
                            <h3 className="mb-5 text-lg font-semibold">Our Offices</h3>
                            <div className="space-y-4 text-sm">
                                <button
                                    onClick={() => handleAddressClick("registered")}
                                    className="flex items-start gap-2 group cursor-pointer text-gray-300 hover:text-[#1a89c7] transition-colors text-left"
                                >
                                    <MapPin size={16} className="flex-shrink-0 mt-1" />
                                    <div>
                                        <p className="font-semibold text-white group-hover:text-[#1a89c7]">Registered Office</p>
                                        <p className="text-xs">{site.address.registered}</p>
                                    </div>
                                </button>
                                <button
                                    onClick={() => handleAddressClick("regional")}
                                    className="flex items-start gap-2 group cursor-pointer text-gray-300 hover:text-[#1a89c7] transition-colors text-left"
                                >
                                    <MapPin size={16} className="flex-shrink-0 mt-1" />
                                    <div>
                                        <p className="font-semibold text-white group-hover:text-[#1a89c7]">Corporate Office</p>
                                        <p className="text-xs">{site.address.regional}</p>
                                    </div>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom bar */}
                <div className="border-t border-white/10 py-4 text-center text-sm text-gray-300">
                    © {new Date().getFullYear()} ShipX Cargo Logistics Pvt. Ltd.
                    All rights reserved.
                </div>
            </footer>

            {/* Map Modal */}
            {showMap && selectedAddress && (
                <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-lg shadow-lg max-w-2xl w-full">
                        <div className="flex items-center justify-between p-6 border-b">
                            <h2 className="text-2xl font-bold text-gray-900">
                                {selectedAddress === "registered" ? "Registered Office" : "Regional Office"}
                            </h2>
                            <button
                                onClick={() => setShowMap(false)}
                                className="text-gray-500 hover:text-gray-700"
                            >
                                <X size={24} />
                            </button>
                        </div>

                        <div className="p-6">
                            <p className="text-gray-700 mb-4 text-sm leading-relaxed">
                                {selectedAddress === "registered"
                                    ? site.address.registered
                                    : site.address.regional}
                            </p>

                            {/* Google Maps Embed */}
                            <iframe
                                width="100%"
                                height="400"
                                style={{ border: 0, borderRadius: "8px" }}
                                loading="lazy"
                                allowFullScreen
                                referrerPolicy="no-referrer-when-downgrade"
                                src={
                                    selectedAddress === "registered"
                                        ? "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.5689259876444!2d77.2051!3d28.6139!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd288c5e5e5d%3A0x1234567890!2sNew%20Delhi!5e0!3m2!1sen!2sin!4v1234567890"
                                        : "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.5689259876444!2d77.2051!3d28.6139!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd288c5e5e5d%3A0x1234567890!2sNew%20Delhi!5e0!3m2!1sen!2sin!4v1234567890"
                                }
                            ></iframe>

                            <a
                                href={`https://www.google.com/maps/search/${encodeURIComponent(
                                    selectedAddress === "registered"
                                        ? site.address.registered
                                        : site.address.regional
                                )}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-block mt-4 bg-[#2b2f8e] hover:bg-[#1f2362] text-white px-6 py-2 rounded-lg transition-colors"
                            >
                                Open in Google Maps
                            </a>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
