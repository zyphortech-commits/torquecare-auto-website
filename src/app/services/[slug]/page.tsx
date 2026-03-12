import { Metadata } from "next";
import Link from "next/link";
import {
  Phone,
  MessageSquare,
  ArrowRight,
  CheckCircle2,
  Clock,
  Shield,
  AlertTriangle,
} from "lucide-react";
import BookingForm from "@/components/ui/BookingForm";
import { notFound } from "next/navigation";

const SERVICE_DATA: Record<string, any> = {
  "general-service": {
    title: "General Car Service",
    description:
      "Periodic maintenance to keep your car running smooth and efficient.",
    includes: [
      "Engine Oil Replacement (Premium Grade)",
      "Oil Filter Replacement",
      "Air Filter Cleaning/Replacement",
      "Coolant Top-up",
      "Brake Fluid Top-up",
      "40-Point Full Vehicle Inspection",
      "Digital Diagnostics Check",
      "Car Wash & Interior Vacuuming",
    ],
    signs: [
      "Service light indicator on dashboard",
      "Reduced fuel efficiency",
      "Engine making unusual noises",
      "Dark or gritty engine oil",
      "Difficulty in starting the car",
    ],
    process: [
      "Visual inspection and trial run",
      "Draining old oil and checking for debris",
      "Replacing filters and topping up fluids",
      "Suspension and brake check",
      "Electrical and battery check",
      "Final wash and quality check",
    ],
    time: "4 - 5 Hours",
  },
  "brake-clutch": {
    title: "Brake & Clutch Repair",
    description:
      "Critical safety maintenance for your car's stopping power and transmission.",
    includes: [
      "Brake Pad Replacement",
      "Brake Disc Machining / Resurfacing",
      "Clutch Plate Replacement",
      "Clutch Cable Adjustment",
      "Brake Line Bleeding",
      "ABS Health Check",
    ],
    signs: [
      "Squealing or grinding noise when braking",
      "Brake pedal feels 'spongy' or soft",
      "Car pulling to one side while braking",
      "Clutch 'slipping' or difficulty in shifting gears",
      "Vibration in steering wheel during braking",
    ],
    process: [
      "Precision measurement of wear and tear",
      "Hydraulic system pressure test",
      "Replacement with high-friction genuine pads",
      "Lubrication of calipers and sliders",
      "Clutch bleeding and pressure plate check",
    ],
    time: "6 - 8 Hours",
  },
  "ac-electrical": {
    title: "Car AC & Electrical Service",
    description:
      "Stay cool and connected with our expert electrical diagnostics.",
    includes: [
      "AC Gas Refilling (R134a)",
      "AC Leakage Testing (Nitrogen)",
      "Cooling Coil Cleaning",
      "Condenser Wash",
      "Battery Strength Test",
      "Wiring & Fuse Check",
      "ECU Error Scanning",
    ],
    signs: [
      "AC not cooling effectively",
      "Foul smell from AC vents",
      "Water leaking inside the cabin",
      "Battery icon on dashboard",
      "Electrical components (vipers, lights) malfunctioning",
    ],
    process: [
      "Temperature and pressure diagnostic",
      "Filter cleaning and antibacterial treatment",
      "Electrical load testing",
      "Error code clearing via OBD-II scanner",
      "Gas charging and compressor oil top-up",
    ],
    time: "3 - 4 Hours",
  },
  "denting-painting": {
    title: "Denting & Painting",
    description:
      "Restore your car to showroom finish with premium paint matching.",
    includes: [
      "Dent Removal (Panel-wise)",
      "Scratch Repair",
      "Full Body Painting",
      "Custom Color Matching",
      "Anti-Rust Coating",
      "Bumper Repair",
    ],
    signs: [
      "Visible dents or scratches",
      "Paint peeling or bubbling",
      "Small patches of rust appearing",
      "Accidental body damage",
      "Faded paint due to sun exposure",
    ],
    process: [
      "Surface preparation and dent pulling",
      "Putty application and sanding",
      "Primer and base coat in dust-free booth",
      "Clear coat for high-gloss finish",
      "Buffing and polishing for uniform shine",
    ],
    time: "2 - 4 Days",
  },
  "car-detailing": {
    title: "Premium Car Detailing",
    description:
      "Protection and rejuvenation for your car's interior and exterior.",
    includes: [
      "Ceramic Coating (9H)",
      "Teflon / Wax Polishing",
      "Interior Deep Cleaning & Sanitization",
      "Engine Bay Detailing",
      "Alloy Wheel Polishing",
      "Paint Protection Film (PPF)",
    ],
    signs: [
      "Paint looking dull or swirly",
      "Rough texture on paint surface",
      "Stains on seats or carpets",
      "Persistent bad odors in cabin",
      "Sticky dashboard or panels",
    ],
    process: [
      "Decontamination wash (clay bar)",
      "Multi-stage paint correction",
      "Interior steam cleaning and extraction",
      "Protective layer application (Ceramic/Wax)",
      "Trim and tire dressing",
    ],
    time: "1 - 2 Days",
  },
};

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const service = SERVICE_DATA[params.slug];
  if (!service) return { title: "Service Not Found" };

  return {
    title: `${service.title} | TorqueCare Auto Garage`,
    description: service.description,
  };
}

export default function ServiceDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const service = SERVICE_DATA[params.slug];

  if (!service) {
    notFound();
  }

  return (
    <div className="pt-32 pb-24">
      <div className="container-custom">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            <div className="space-y-6">
              <Link
                href="/services"
                className="text-accent font-bold text-sm flex items-center gap-1 hover:gap-2 transition-all"
              >
                <ArrowRight className="rotate-180" size={16} /> Back to Services
              </Link>
              <h1 className="text-5xl font-bold text-primary">
                {service.title}
              </h1>
              <p className="text-xl text-muted leading-relaxed">
                {service.description}
              </p>
            </div>

            {/* Inclusions */}
            <div className="bg-gray-50 p-8 rounded-2xl border border-gray-100">
              <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <CheckCircle2 className="text-accent" /> What's Included
              </h3>
              <div className="grid md:grid-cols-2 gap-4">
                {service.includes.map((item: string, idx: number) => (
                  <div key={idx} className="flex gap-2">
                    <CheckCircle2
                      size={18}
                      className="text-accent shrink-0 mt-0.5"
                    />
                    <span className="text-primary text-sm font-medium">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Signs */}
            <div className="space-y-6">
              <h3 className="text-2xl font-bold flex items-center gap-2">
                <AlertTriangle className="text-yellow-500" /> Signs You Need
                This Service
              </h3>
              <ul className="grid gap-3">
                {service.signs.map((item: string, idx: number) => (
                  <li key={idx} className="flex gap-3 text-muted">
                    <div className="w-1.5 h-1.5 bg-yellow-500 rounded-full mt-2.5 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Process */}
            <div className="space-y-8">
              <h3 className="text-2xl font-bold flex items-center gap-2">
                <Clock className="text-secondary" /> Our Process
              </h3>
              <div className="space-y-6">
                {service.process.map((item: string, idx: number) => (
                  <div key={idx} className="flex gap-4 relative">
                    <div className="w-8 h-8 rounded-full bg-secondary/10 text-secondary flex items-center justify-center font-bold text-sm shrink-0 border border-secondary/20">
                      {idx + 1}
                    </div>
                    <p className="text-primary font-medium pt-1">{item}</p>
                    {idx !== service.process.length - 1 && (
                      <div className="absolute top-8 left-4 w-[1px] h-6 bg-secondary/20" />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Time Quote */}
            <div className="bg-secondary text-white p-6 rounded-xl flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Clock size={24} />
                <div>
                  <p className="text-xs uppercase font-bold text-secondary-foreground/70">
                    Estimated Time
                  </p>
                  <p className="text-lg font-bold">{service.time}</p>
                </div>
              </div>
              <Shield size={32} className="opacity-20" />
            </div>
          </div>

          {/* Sidebar / Form */}
          <div className="space-y-8">
            <div className="sticky top-32 space-y-6">
              <div className="bg-white border border-gray-100 rounded-3xl shadow-xl p-8">
                <h4 className="text-xl font-bold mb-6">Book This Service</h4>
                <BookingForm />
              </div>

              <div className="bg-primary text-white p-8 rounded-3xl space-y-6">
                <h4 className="text-lg font-bold">Need Immediate Help?</h4>
                <p className="text-sm text-gray-400">
                  Our emergency hotline is available 24/7 for breakdown and
                  towing service.
                </p>
                <div className="flex flex-col gap-3">
                  <a
                    href="tel:+919876543210"
                    className="btn-primary flex items-center justify-center gap-2"
                  >
                    <Phone size={18} /> Call Now
                  </a>
                  <a
                    href="https://wa.me/919876543210"
                    className="flex items-center justify-center gap-2 font-bold text-green-500"
                  >
                    <MessageSquare size={18} /> WhatsApp Support
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
