import { Metadata } from "next";
import Link from "next/link";

import {
  Phone,
  MessageSquare,
  ShieldCheck,
  Clock,
  CheckCircle2,
  Star,
  ArrowRight,
  MapPin,
  ChevronRight,
} from "lucide-react";
import ServiceCard from "@/components/ui/ServiceCard";
import TestimonialCard from "@/components/ui/TestimonialCard";
import BookingForm from "@/components/ui/BookingForm";

const SERVICES = [
  {
    title: "General Service",
    description:
      "Multi-point inspection, oil change, and full vehicle health check.",
    icon: "Oil",
    href: "/services/general-service",
  },
  {
    title: "Brake & Clutch",
    description:
      "Brake pad replacement, disc resurfacing, and clutch overhaul.",
    icon: "Disc",
    href: "/services/brake-clutch",
  },
  {
    title: "AC & Electrical",
    description: "AC gas refilling, compressor repair, and wiring diagnostics.",
    icon: "Zap",
    href: "/services/ac-electrical",
  },
  {
    title: "Denting & Painting",
    description: "Premium paint matching, scratch removal, and body repairs.",
    icon: "Paintbrush",
    href: "/services/denting-painting",
  },
  {
    title: "Car Detailing",
    description: "Ceramic coating, interior deep cleaning, and wax polish.",
    icon: "Sparkles",
    href: "/services/car-detailing",
  },
  {
    title: "Roadside Assistance",
    description: "24/7 emergency towing and on-site minor repairs.",
    icon: "Truck",
    href: "/contact",
  },
];

export const metadata: Metadata = {
  title: "TorqueCare Auto Garage | Best Car Service in Mumbai & Thane",
  description:
    "Get professional car repair, detailing, and roadside assistance in Mumbai. Transparent pricing, genuine parts, and expert technicians. Book your service online!",
};

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden bg-primary">
        {/* Background Patterns */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-1/4 -left-20 w-96 h-96 bg-accent rounded-full blur-[120px]" />
          <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-secondary rounded-full blur-[120px]" />
        </div>

        <div className="container-custom relative z-10 grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-sm font-bold">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
              </span>
              Now Serving Mumbai & Thane
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight">
              Car Service & Repairs You Can{" "}
              <span className="text-accent">Trust</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-lg leading-relaxed">
              From regular servicing to brakes, AC, detailing, and emergency
              roadside help — TorqueCare keeps your car safe and smooth.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/contact#booking"
                className="btn-primary flex items-center gap-2"
              >
                Book Service <ArrowRight size={20} />
              </Link>
              <a
                href="tel:+919876543210"
                className="btn-outline border-white text-white hover:bg-white hover:text-primary flex items-center gap-2"
              >
                <Phone size={20} /> Call Now
              </a>
              <a
                href="https://wa.me/919876543210"
                className="flex items-center gap-2 font-bold text-green-500 hover:text-green-400"
              >
                <MessageSquare size={20} /> WhatsApp Us
              </a>
            </div>
          </div>

          <div className="relative hidden lg:block">
            <div className="absolute -inset-4 bg-accent/20 rounded-2xl blur-3xl" />
            <div className="relative bg-gray-900 border border-white/10 rounded-2xl p-4 shadow-2xl">
              <svg viewBox="0 0 800 500" className="w-full h-auto rounded-lg">
                <rect width="800" height="500" fill="#111827" />
                <path
                  d="M150 350 L200 250 L600 250 L700 350 L750 350 L750 420 L100 420 L100 350 Z"
                  fill="#F97316"
                />
                <circle
                  cx="200"
                  cy="420"
                  r="45"
                  fill="#111827"
                  stroke="#374151"
                  strokeWidth="8"
                />
                <circle
                  cx="650"
                  cy="420"
                  r="45"
                  fill="#111827"
                  stroke="#374151"
                  strokeWidth="8"
                />
              </svg>
              <div className="absolute bottom-8 right-8 bg-white p-4 rounded-xl shadow-lg border border-gray-100 flex items-center gap-3">
                <div className="bg-green-100 p-2 rounded-full">
                  <CheckCircle2 className="text-green-600" size={24} />
                </div>
                <div>
                  <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">
                    Status
                  </p>
                  <p className="text-primary font-bold">Service Ready</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="bg-white py-10 border-b border-gray-100">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="flex items-center gap-4 group">
              <div className="bg-accent/10 p-3 rounded-lg">
                <Clock className="text-accent" />
              </div>
              <div>
                <p className="font-bold text-primary">Same-Day</p>
                <p className="text-xs text-muted">Diagnosis</p>
              </div>
            </div>
            <div className="flex items-center gap-4 group">
              <div className="bg-accent/10 p-3 rounded-lg">
                <ShieldCheck className="text-accent" />
              </div>
              <div>
                <p className="font-bold text-primary">Genuine Parts</p>
                <p className="text-xs text-muted">Original Spares</p>
              </div>
            </div>
            <div className="flex items-center gap-4 group">
              <div className="bg-accent/10 p-3 rounded-lg">
                <Star className="text-accent" />
              </div>
              <div>
                <p className="font-bold text-primary">Warranty</p>
                <p className="text-xs text-muted">Quality Secured</p>
              </div>
            </div>
            <div className="flex items-center gap-4 group">
              <div className="bg-accent/10 p-3 rounded-lg">
                <MapPin className="text-accent" />
              </div>
              <div>
                <p className="font-bold text-primary">Pickup & Drop</p>
                <p className="text-xs text-muted">Mumbai Wide</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-background">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="space-y-4 max-w-2xl">
              <h2 className="text-accent font-bold uppercase tracking-widest text-sm">
                Our Expertise
              </h2>
              <h3 className="text-4xl md:text-5xl font-bold text-primary">
                High-Quality Car Services
              </h3>
            </div>
            <Link
              href="/services"
              className="font-bold text-primary flex items-center gap-2 group border-b-2 border-accent pb-1"
            >
              View All{" "}
              <ChevronRight
                size={20}
                className="group-hover:translate-x-1 transition-transform"
              />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((service, index) => (
              <ServiceCard key={index} {...service} />
            ))}
          </div>
        </div>
      </section>

      {/* Booking Form Implementation */}
      <section id="booking" className="py-24 bg-white relative">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div className="space-y-8">
              <div className="space-y-4">
                <h2 className="text-accent font-bold uppercase tracking-widest text-sm">
                  Booking
                </h2>
                <h3 className="text-4xl font-bold text-primary">
                  Book Your Service
                </h3>
                <p className="text-muted text-lg">
                  Fast confirmation within 15 mins.
                </p>
              </div>

              <div className="grid gap-6">
                <div className="flex gap-4 p-4 rounded-xl border border-gray-100">
                  <div className="p-3 bg-accent/10 rounded-lg text-accent">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-primary">Instant Support</h4>
                    <p className="font-bold text-accent">+91 98765 43210</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-8 md:p-12">
              <BookingForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
