import { Metadata } from "next";
import Link from "next/link";

import {
  ArrowRight,
  Wrench as Oil,
  Disc,
  Zap,
  Paintbrush,
  Sparkles,
  Truck,
  CheckCircle2,
} from "lucide-react";
import ServiceCard from "@/components/ui/ServiceCard";

const ALL_SERVICES = [
  {
    title: "General Service",
    description:
      "multi-point inspection, oil change, filter replacements, and full vehicle health report. Ideal for periodic maintenance.",
    icon: "Oil",
    href: "/services/general-service",
  },
  {
    title: "Brake & Clutch",
    description:
      "Complete brake system overhauling, pad replacement, disc machining, and clutch plate replacement for safety.",
    icon: "Disc",
    href: "/services/brake-clutch",
  },
  {
    title: "AC & Electrical",
    description:
      "AC gas charging, leak detection, compressor repair, and advanced electrical diagnostics for all car electronics.",
    icon: "Zap",
    href: "/services/ac-electrical",
  },
  {
    title: "Denting & Painting",
    description:
      "Accident repairs, scratch removals, and high-quality painting with computer-aided color matching.",
    icon: "Paintbrush",
    href: "/services/denting-painting",
  },
  {
    title: "Car Detailing",
    description:
      "Ceramic coating, interior deep cleaning, paint protection film (PPF), and premium wax polishing services.",
    icon: "Sparkles",
    href: "/services/car-detailing",
  },
  {
    title: "Roadside Assistance",
    description:
      "24/7 Breakdown assistance, towing, jump-start, and flat tyre support across Mumbai and Thane.",
    icon: "Truck",
    href: "/contact",
  },
];

export const metadata: Metadata = {
  title: "Professional Car Services | TorqueCare Auto Garage",
  description:
    "Explore our range of car services in Mumbai - from General Servicing to Brake Repair, AC Electrical, and Premium Detailing.",
};

export default function ServicesPage() {
  return (
    <div className="pt-32 pb-24">
      <div className="container-custom">
        {/* Header */}
        <div className="max-w-3xl mb-16 space-y-6">
          <h1 className="text-5xl font-bold text-primary">
            Professional Car Services
          </h1>
          <p className="text-xl text-muted leading-relaxed">
            From luxury sedans to daily commuters, we provide specialized care
            for every vehicle. Our technicians use the latest tools and genuine
            parts to ensure your car stays in factory condition.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
          {ALL_SERVICES.map((service, index) => (
            <ServiceCard key={index} {...service} />
          ))}
        </div>

        {/* Why our service is different */}
        <div className="bg-primary text-white p-12 rounded-3xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-accent/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          <div className="relative z-10 grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl font-bold">
                Standardized Service Quality
              </h2>
              <p className="text-gray-400">
                Every car that enters TorqueCare goes through a rigorous
                inspection process. We don't just fix what's broken; we ensure
                your car is safe for the road.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  "40-Point Inspection",
                  "Digital Service Report",
                  "Genuine OES Spares",
                  "Transparent Pricing",
                  "Expert Technicians",
                  "Wash & Vacuum Included",
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-sm">
                    <CheckCircle2 size={16} className="text-accent" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex justify-center lg:justify-end">
              <div className="inline-flex flex-col gap-4 bg-white/5 p-8 rounded-2xl border border-white/10 backdrop-blur-sm">
                <p className="text-center font-bold text-accent uppercase tracking-widest text-xs">
                  Need a Quote?
                </p>
                <p className="text-center text-xl font-bold">
                  Call our Service Advisor
                </p>
                <a href="tel:+919876543210" className="btn-primary text-center">
                  +91 98765 43210
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
