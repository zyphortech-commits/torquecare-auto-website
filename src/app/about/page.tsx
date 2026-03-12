import { Metadata } from "next";
import {
  ShieldCheck,
  Users,
  Wrench,
  Award,
  CheckCircle2,
  Star,
} from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Us | TorqueCare Auto Garage Mumbai",
  description:
    "Learn about the mission, team, and high workshop standards that make TorqueCare the most trusted name in Mumbai car care.",
};

export default function AboutPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Header */}
      <section className="pt-40 pb-20 bg-primary text-white">
        <div className="container-custom">
          <div className="max-w-3xl space-y-6">
            <h1 className="text-5xl font-bold">More Than Just a Repair Shop</h1>
            <p className="text-xl text-gray-400 leading-relaxed">
              Founded with a mission to bring transparency and reliability to
              Mumbai's car owners, TorqueCare is the new standard in automotive
              care.
            </p>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-24 bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <h2 className="text-accent font-bold uppercase tracking-widest text-sm">
                Our Story
              </h2>
              <h3 className="text-4xl font-bold text-primary">
                Redefining Car Servicing Since 2009
              </h3>
              <div className="space-y-4 text-muted leading-relaxed">
                <p>
                  TorqueCare started as a small two-bay garage in Thane West
                  with a simple goal:{" "}
                  <strong>Honest repairs at fair prices.</strong> We saw how car
                  owners were frustrated with hidden costs and poor
                  communication at authorized centers and local unorganized
                  garages.
                </p>
                <p>
                  We decided to bridge that gap by combining dealership-level
                  tools and technology with the personal touch and affordability
                  of a local garage. Today, we service over 800+ cars every
                  month, but our commitment to transparency remains the same.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-8 pt-6">
                <div className="space-y-2">
                  <p className="text-4xl font-bold text-primary">15+</p>
                  <p className="text-xs font-bold uppercase tracking-widest text-accent">
                    Years of Excellence
                  </p>
                </div>
                <div className="space-y-2">
                  <p className="text-4xl font-bold text-primary">50k+</p>
                  <p className="text-xs font-bold uppercase tracking-widest text-accent">
                    Happy Customers
                  </p>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="bg-accent/10 absolute -inset-4 rounded-3xl -rotate-2" />
              <div className="relative bg-gray-900 aspect-video rounded-2xl overflow-hidden shadow-2xl flex items-center justify-center">
                <div className="text-center group cursor-pointer">
                  <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                    <Wrench className="text-white" size={24} />
                  </div>
                  <p className="text-white font-bold tracking-widest uppercase text-xs">
                    Our Workshop Standards
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 bg-gray-50">
        <div className="container-custom text-center mb-16 space-y-4">
          <h2 className="text-accent font-bold uppercase tracking-widest text-sm">
            The Experts
          </h2>
          <h3 className="text-4xl font-bold text-primary">
            Meet Our Leadership Team
          </h3>
        </div>
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto">
            <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm text-center space-y-4">
              <div className="w-24 h-24 bg-gray-200 rounded-full mx-auto" />
              <div>
                <h4 className="text-xl font-bold text-primary">Rahul Mehta</h4>
                <p className="text-accent font-medium text-sm">
                  Lead Technical Advisor
                </p>
              </div>
              <p className="text-muted text-sm italic">
                "20 years of experience with German and Japanese brands.
                Precision is my only standard."
              </p>
            </div>
            <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm text-center space-y-4">
              <div className="w-24 h-24 bg-gray-200 rounded-full mx-auto" />
              <div>
                <h4 className="text-xl font-bold text-primary">
                  Sandeep Kulkarni
                </h4>
                <p className="text-accent font-medium text-sm">
                  Chief Operations Officer
                </p>
              </div>
              <p className="text-muted text-sm italic">
                "I ensure our parts inventory and service workflow are seamless
                for our clients."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Workshop Standards */}
      <section className="py-24 bg-white">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
            <h2 className="text-accent font-bold uppercase tracking-widest text-sm">
              Quality Control
            </h2>
            <h3 className="text-4xl font-bold text-primary">
              Our Workshop Standards
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: ShieldCheck,
                title: "Genuine Parts",
                desc: "We only use original equipment spares from trusted brands.",
              },
              {
                icon: Users,
                title: "Trained Staff",
                desc: "Certified technicians with specialized training in luxury brands.",
              },
              {
                icon: Star,
                title: "Clean Bays",
                desc: "A clean workshop leads to clean and organized repairs.",
              },
              {
                icon: Award,
                title: "Warranty",
                desc: "Every service comes with a promise of quality and support.",
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="p-6 border border-gray-100 rounded-2xl hover:border-accent group transition-all"
              >
                <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center text-primary group-hover:bg-accent group-hover:text-white mb-6 transition-all">
                  <item.icon size={24} />
                </div>
                <h4 className="text-lg font-bold text-primary mb-2">
                  {item.title}
                </h4>
                <p className="text-muted text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Promise */}
      <section className="py-24 bg-primary text-white">
        <div className="container-custom text-center max-w-4xl mx-auto space-y-8">
          <h2 className="text-4xl font-bold">The TorqueCare Promise</h2>
          <p className="text-xl text-gray-400">
            We will never recommend a repair that your car doesn't need. We will
            always show you the old parts we replaced. We will treat your car
            like it's our own.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/contact#booking" className="btn-primary">
              Experience the Difference
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
