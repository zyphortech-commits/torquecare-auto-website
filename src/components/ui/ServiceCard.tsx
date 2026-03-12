import Link from "next/link";
import {
  ArrowRight,
  Wrench as Oil,
  Disc,
  Zap,
  Paintbrush,
  Sparkles,
  Truck,
} from "lucide-react";
import { cn } from "@/lib/utils";

const ICONS: Record<string, any> = {
  Oil,
  Disc,
  Zap,
  Paintbrush,
  Sparkles,
  Truck,
};

interface ServiceCardProps {
  title: string;
  description: string;
  icon: string;
  href: string;
}

export default function ServiceCard({
  title,
  description,
  icon,
  href,
}: ServiceCardProps) {
  const Icon = ICONS[icon] || Oil;

  return (
    <div className="group bg-white p-8 rounded-2xl border border-gray-100 hover:border-accent hover:shadow-xl transition-all duration-300 flex flex-col h-full">
      <div className="w-14 h-14 bg-accent/10 rounded-xl flex items-center justify-center text-accent mb-6 group-hover:scale-110 group-hover:bg-accent group-hover:text-white transition-all duration-300">
        <Icon size={28} />
      </div>
      <h4 className="text-xl font-bold text-primary mb-3 group-hover:text-accent transition-colors">
        {title}
      </h4>
      <p className="text-muted text-sm leading-relaxed mb-6 flex-grow">
        {description}
      </p>
      <Link
        href={href}
        className="inline-flex items-center gap-2 text-sm font-bold text-primary group-hover:gap-3 transition-all"
      >
        Learn More <ArrowRight size={18} className="text-accent" />
      </Link>
    </div>
  );
}
