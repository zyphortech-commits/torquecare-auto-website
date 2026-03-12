import { Metadata } from "next";
import Link from "next/link";

import { ArrowLeft, Clock, Calendar, User } from "lucide-react";

const POSTS = [
  {
    slug: "pre-trip-car-service-checklist",
    title: "Car Service Checklist Before a Long Drive",
    excerpt:
      "Planning a road trip from Mumbai? Ensure your car is ready for the long haul with this essential maintenance checklist.",
    date: "Feb 24, 2024",
    author: "Rahul Mehta",
    readTime: "5 min read",
  },
  {
    slug: "signs-brake-pads-need-replacement",
    title: "Signs Your Brake Pads Need Replacement",
    excerpt:
      "Don't ignore the squeal! Learn the critical warning signs that your car's brakes need immediate professional attention.",
    date: "Feb 18, 2024",
    author: "Sandeep Kulkarni",
    readTime: "4 min read",
  },
  {
    slug: "car-ac-cooling-issues-fixes",
    title: "AC Cooling Issues: Common Causes & Fixes",
    excerpt:
      "Mumbai heat can be brutal if your car AC isn't performing. Here's why your AC might be underperforming and how to fix it.",
    date: "Feb 12, 2024",
    author: "Rahul Mehta",
    readTime: "6 min read",
  },
  {
    slug: "maintain-tyre-health-city-driving",
    title: "How to Maintain Tyre Health in City Driving",
    excerpt:
      "Potholes and bumper-to-bumper traffic can take a toll on your tyres. Tips to extend the life of your car's rubber.",
    date: "Feb 05, 2024",
    author: "Sandeep Kulkarni",
    readTime: "5 min read",
  },
  {
    slug: "denting-painting-guide",
    title: "When to Get Denting & Painting Done",
    excerpt:
      "From small scratches to major accidental damage, understand the process and timing of bodywork restoration.",
    date: "Jan 28, 2024",
    author: "Rahul Mehta",
    readTime: "4 min read",
  },
  {
    slug: "detailing-vs-wash-difference",
    title: "Car Detailing vs Car Wash: What's the Difference?",
    excerpt:
      "Think they are the same? Car detailing goes much deeper than a standard wash. Discover why your luxury car needs both.",
    date: "Jan 20, 2024",
    author: "Sandeep Kulkarni",
    readTime: "7 min read",
  },
];

export const metadata: Metadata = {
  title: "Car Maintenance Tips & Resources | TorqueCare Garage",
  description:
    "Expert advice on car maintenance, brake safety, AC cooling, and tyre care for Mumbai car owners.",
};

export default function ResourcesPage() {
  return (
    <div className="pt-32 pb-24">
      <div className="container-custom">
        <div className="max-w-3xl mb-16 space-y-6">
          <h1 className="text-5xl font-bold text-primary">
            Car Maintenance Resources
          </h1>
          <p className="text-xl text-muted leading-relaxed">
            Everything you need to know about keeping your car in top shape in
            Mumbai's unique driving conditions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {POSTS.map((post, idx) => (
            <Link
              key={idx}
              href={`/resources/${post.slug}`}
              className="group flex flex-col bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl hover:border-accent transition-all duration-300"
            >
              <div className="p-8 flex flex-col h-full">
                <div className="flex items-center gap-4 text-xs font-bold text-accent uppercase tracking-widest mb-4">
                  <span className="flex items-center gap-1">
                    <Calendar size={12} /> {post.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock size={12} /> {post.readTime}
                  </span>
                </div>
                <h3 className="text-2xl font-bold text-primary mb-4 group-hover:text-accent transition-colors leading-tight">
                  {post.title}
                </h3>
                <p className="text-muted text-sm leading-relaxed mb-8 flex-grow">
                  {post.excerpt}
                </p>
                <div className="flex items-center justify-between pt-6 border-t border-gray-50">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center text-xs font-bold text-primary">
                      {post.author.charAt(0)}
                    </div>
                    <span className="text-xs font-bold text-primary">
                      {post.author}
                    </span>
                  </div>
                  <span className="text-accent group-hover:translate-x-1 transition-transform">
                    <ArrowLeft className="rotate-180" size={20} />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
