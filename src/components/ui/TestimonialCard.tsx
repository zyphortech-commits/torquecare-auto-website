import { Star, Quote } from "lucide-react";

interface TestimonialCardProps {
  name: string;
  location: string;
  text: string;
  rating: number;
}

export default function TestimonialCard({
  name,
  location,
  text,
  rating,
}: TestimonialCardProps) {
  return (
    <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow relative">
      <div className="absolute top-8 right-8 text-accent/10">
        <Quote size={40} fill="currentColor" />
      </div>
      <div className="flex gap-1 mb-4">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            size={16}
            className={i < rating ? "fill-accent text-accent" : "text-gray-200"}
          />
        ))}
      </div>
      <p className="text-muted text-sm leading-relaxed mb-6 italic">"{text}"</p>
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white font-bold text-sm">
          {name.charAt(0)}
        </div>
        <div>
          <p className="font-bold text-primary text-sm">{name}</p>
          <p className="text-xs text-muted">{location}</p>
        </div>
      </div>
    </div>
  );
}
