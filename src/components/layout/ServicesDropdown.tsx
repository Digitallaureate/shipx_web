"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { site } from "@/config/site";

export default function ServicesDropdown({ active }: { active: boolean }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative group">
      <button
        className={`flex items-center gap-2 transition-colors duration-200 ${
          active ? "text-[#1a89c7]" : "text-white hover:text-[#1a89c7]"
        }`}
        onMouseEnter={() => setIsOpen(true)}
        onMouseLeave={() => setIsOpen(false)}
      >
        Services
        <ChevronDown size={18} className={`transition-transform ${isOpen ? "rotate-180" : ""}`} />
      </button>

      {/* Dropdown menu */}
      {isOpen && (
        <div
          className="absolute left-0 top-full mt-0 w-48 bg-white text-gray-900 rounded-md shadow-lg z-50"
          onMouseEnter={() => setIsOpen(true)}
          onMouseLeave={() => setIsOpen(false)}
        >
          {site.servicesGrid.map((service) => (
            <Link
              key={service.id}
              href={`/services/${service.id}`}
              className="block px-4 py-3 hover:bg-[#1a89c7] hover:text-white transition-colors first:rounded-t-md last:rounded-b-md"
              onClick={() => setIsOpen(false)}
            >
              {service.title}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
