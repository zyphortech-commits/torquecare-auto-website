import { Metadata } from "next";
import { Check, Info, Phone, MessageSquare } from "lucide-react";

import Link from "next/link";

const PACKAGES = [
  {
    name: "Basic Care",
    tagline: "Periodic Essential Service",
    idealFor: "Routine maintenance every 5,000 km",
    features: [
      "Engine Oil Replacement",
      "Oil Filter change",
      "Air Filter cleaning",
      "Coolant Top-up",
      "Brake Fluid Top-up",
      "40-Point Digital Inspection",
      "Exterior Wash",
    ],
    highlight: false,
  },
  {
    name: "Plus Care",
    tagline: "Advanced Performance Service",
    idealFor: "Comprehensive check every 10,000 km",
    features: [
      "Everything in Basic Care",
      "Air Filter Replacement",
      "Fuel Filter Check",
      "Spark Plug Cleaning",
      "Brake Pad Cleaning & Adjustment",
      "Suspension Check",
      "AC Filter Cleaning",
      "Wheel Alignment & Balancing",
      "Interior Vacuuming",
    ],
    highlight: true,
  },
  {
    name: "Complete Care",
    tagline: "Showroom Finish & Protection",
    idealFor: "Annual deep rejuvenation",
    features: [
      "Everything in Plus Care",
      "Full Interior Deep Cleaning",
      "Engine Bay Detailing",
      "Machine Wax Polishing",
      "AC Gas Level Check",
      "Wheel Rotation",
      "Priority Service Slot",
      "Pickup & Drop Included",
    ],
    highlight: false,
  },
];

export const metadata: Metadata = {
  title: "Service Packages & Pricing | TorqueCare Auto Garage",
  description:
    "Transparent tiered pricing for car servicing in Mumbai. Choose between Basic, Plus, and Complete care packages.",
};

export default function PricingPage() {
  return (
    <div className="pt-32 pb-24 bg-background">
      <div className="container-custom">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h1 className="text-5xl font-bold text-primary">
            Transparent Pricing
          </h1>
          <p className="text-xl text-muted">
            No hidden costs. No unnecessary repairs. Choose a package that fits
            your car's needs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {PACKAGES.map((pkg, idx) => (
            <div
              key={idx}
              className={`relative flex flex-col p-8 rounded-3xl border ${
                pkg.highlight
                  ? "border-accent bg-white shadow-2xl scale-105 z-10"
                  : "border-gray-100 bg-white shadow-sm"
              }`}
            >
              {pkg.highlight && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-accent text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest">
                  Most Popular
                </div>
              )}

              <div className="mb-8">
                <h3 className="text-2xl font-bold text-primary">{pkg.name}</h3>
                <p className="text-accent font-medium text-sm">{pkg.tagline}</p>
                <div className="mt-4 p-3 bg-gray-50 rounded-lg border border-gray-100 italic text-xs text-muted">
                  Ideal for: {pkg.idealFor}
                </div>
              </div>

              <ul className="space-y-4 mb-10 flex-grow">
                {pkg.features.map((feature, fIdx) => (
                  <li key={fIdx} className="flex gap-3 text-sm">
                    <Check size={18} className="text-accent shrink-0" />
                    <span className="text-primary font-medium">{feature}</span>
                  </li>
                ))}
              </ul>

              <Link
                href="/contact#booking"
                className={`w-full py-4 rounded-xl font-bold text-center transition-all ${
                  pkg.highlight
                    ? "bg-accent text-white hover:bg-accent/90"
                    : "bg-primary text-white hover:bg-primary/90"
                }`}
              >
                Book Package
              </Link>
            </div>
          ))}
        </div>

        {/* Disclaimer */}
        <div className="max-w-3xl mx-auto bg-blue-50 border border-blue-100 p-6 rounded-2xl flex gap-4">
          <Info className="text-secondary shrink-0" size={24} />
          <div className="space-y-2">
            <h4 className="font-bold text-primary">
              Important Note on Pricing
            </h4>
            <p className="text-sm text-muted">
              Final estimate depends on vehicle inspection, car segment
              (Hatchback/Sedan/SUV), and specific parts or consumables required.
              Prices shown at our workshop are inclusive of GST.
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-24 text-center space-y-8">
          <h3 className="text-3xl font-bold text-primary">
            Need a custom repair estimate?
          </h3>
          <div className="flex flex-wrap justify-center gap-6">
            <a
              href="tel:+919876543210"
              className="flex items-center gap-3 font-bold text-primary p-4 rounded-2xl border border-gray-200 hover:border-accent transition-colors"
            >
              <div className="bg-accent/10 p-2 rounded-lg text-accent">
                <Phone size={20} />
              </div>
              Call +91 98765 43210
            </a>
            <a
              href="https://wa.me/919876543210"
              className="flex items-center gap-3 font-bold text-primary p-4 rounded-2xl border border-gray-200 hover:border-green-500 transition-colors"
            >
              <div className="bg-green-100 p-2 rounded-lg text-green-600">
                <MessageSquare size={20} />
              </div>
              WhatsApp Estimator
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
