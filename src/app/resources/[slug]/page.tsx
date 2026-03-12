import { Metadata } from "next";
import Link from "next/link";

import {
  ArrowLeft,
  Clock,
  Calendar,
  User,
  Share2,
  Facebook,
  Twitter,
  Link as LinkIcon,
  MessageSquare,
  Phone,
} from "lucide-react";
import BookingForm from "@/components/ui/BookingForm";

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const isTargetPost = params.slug === "pre-trip-car-service-checklist";
  return {
    title: isTargetPost
      ? "Car Service Checklist Before a Long Drive | TorqueCare"
      : "Car Maintenance Tips | TorqueCare",
    description: isTargetPost
      ? "Essential car service checklist before a long road trip from Mumbai."
      : "Expert car maintenance advice from TorqueCare Auto Garage.",
  };
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  // We'll implement content for one specific post, others can use the same skeleton for now.
  const isTargetPost = params.slug === "pre-trip-car-service-checklist";

  return (
    <div className="pt-32 pb-24">
      <div className="container-custom">
        <div className="grid lg:grid-cols-3 gap-16">
          <div className="lg:col-span-2 space-y-12">
            {/* Header */}
            <div className="space-y-6">
              <Link
                href="/resources"
                className="text-accent font-bold text-sm flex items-center gap-1 hover:gap-2 transition-all"
              >
                <ArrowLeft size={16} /> Back to Resources
              </Link>
              <h1 className="text-5xl font-bold text-primary leading-tight">
                {isTargetPost
                  ? "Car Service Checklist Before a Long Drive"
                  : "Car Maintenance Tips & Tricks"}
              </h1>
              <div className="flex flex-wrap items-center gap-6 text-muted border-b border-gray-100 pb-8">
                <div className="flex items-center gap-2">
                  <Calendar size={18} /> <span>Feb 24, 2024</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock size={18} /> <span>5 min read</span>
                </div>
                <div className="flex items-center gap-2">
                  <User size={18} /> <span>Rahul Mehta</span>
                </div>
              </div>
            </div>

            {/* Content (Realistic for the target post) */}
            <article className="prose prose-lg max-w-none text-muted space-y-8">
              <p className="text-xl text-primary font-medium leading-relaxed italic">
                Planning a road trip from Mumbai to Goa, Mahabaleshwar, or
                beyond? A breakdown in the middle of a highway can ruin your
                vacation. Here's what you MUST check before hitting the road.
              </p>

              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-primary">
                  1. Fluid Levels: The Lifeblood of Your Car
                </h3>
                <p>
                  Check your engine oil, coolant, brake fluid, and windshield
                  washer fluid. If your service is due within the next 1,000 km,
                  get it done BEFORE the trip. Heat and high speeds put extra
                  stress on these fluids.
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>
                    <strong>Engine Oil:</strong> Check color and level. If it's
                    dark and gritty, change it.
                  </li>
                  <li>
                    <strong>Coolant:</strong> Ensure the overflow tank is at the
                    correct level to prevent overheating on highways.
                  </li>
                </ul>
              </div>

              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-primary">
                  2. Tyre Condition & Pressure
                </h3>
                <p>
                  Tyres expand with heat. Check for tread depth (use the coin
                  test) and look for any sidewall cracks or bulges. Don't forget
                  to check the spare tyre pressure too!
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>
                    Properly inflated tyres improve fuel efficiency by up to 3%.
                  </li>
                  <li>Ensure your toolkit and jack are in working order.</li>
                </ul>
              </div>

              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-primary">
                  3. Braking Power
                </h3>
                <p>
                  In Mumbai-Pune Expressway or Ghat roads, your brakes work
                  overtime. Listen for squealing or feel for vibrations when
                  braking. If the pads are thin, replace them to avoid brake
                  fade during downhill driving.
                </p>
              </div>

              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-primary">
                  4. Electricals & Battery
                </h3>
                <p>
                  A dead battery at a pit stop is a common highway nightmare.
                  Check for terminal corrosion and ensure all lights—headlights,
                  indicators, and brake lights—are working perfectly for night
                  driving safety.
                </p>
              </div>

              <div className="bg-orange-50 p-8 rounded-2xl border border-orange-100 flex gap-6 mt-12">
                <div className="shrink-0 text-accent">
                  <Share2 size={32} />
                </div>
                <div className="space-y-2">
                  <h4 className="text-lg font-bold text-primary">
                    Summary Tip
                  </h4>
                  <p className="text-sm">
                    We recommend a <strong>Full Pre-Trip Inspection</strong> at
                    TorqueCare. It takes just 45 minutes and gives you the peace
                    of mind you deserve.
                  </p>
                </div>
              </div>
            </article>

            {/* Share & Footer */}
            <div className="border-t border-gray-100 pt-12 flex flex-col md:flex-row justify-between items-center gap-6">
              <div className="flex items-center gap-4">
                <span className="text-sm font-bold uppercase tracking-widest">
                  Share this post:
                </span>
                <div className="flex gap-2">
                  <button className="p-2 border border-gray-100 rounded-full hover:bg-primary hover:text-white transition-all">
                    <Facebook size={18} />
                  </button>
                  <button className="p-2 border border-gray-100 rounded-full hover:bg-primary hover:text-white transition-all">
                    <Twitter size={18} />
                  </button>
                  <button className="p-2 border border-gray-100 rounded-full hover:bg-primary hover:text-white transition-all">
                    <LinkIcon size={18} />
                  </button>
                </div>
              </div>
              <div className="flex gap-4">
                <Link
                  href="/resources"
                  className="text-primary font-bold hover:text-accent transition-colors"
                >
                  More Resources
                </Link>
                <span className="text-gray-300">|</span>
                <Link
                  href="/services"
                  className="text-primary font-bold hover:text-accent transition-colors"
                >
                  Our Services
                </Link>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            <div className="sticky top-32 space-y-8">
              <div className="bg-white border border-gray-100 rounded-3xl shadow-xl p-8">
                <h3 className="text-xl font-bold mb-6">Book an Inspection</h3>
                <BookingForm />
              </div>

              <div className="p-8 bg-primary rounded-3xl text-white space-y-6">
                <h3 className="text-2xl font-bold leading-tight line-clamp-2">
                  Get Your Car Ready for the Road
                </h3>
                <p className="text-sm text-gray-400">
                  Our Pre-Trip inspection covers 40 critical points including
                  tyres, fluids, and brakes.
                </p>
                <div className="space-y-3">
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
                    <MessageSquare size={18} /> WhatsApp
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
