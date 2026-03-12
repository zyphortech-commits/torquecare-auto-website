import { Metadata } from "next";
import Link from "next/link";
import FAQAccordion from "@/components/ui/FAQAccordion";
import { Phone, MessageSquare } from "lucide-react";

const FAQS = [
  {
    question: "Do you provide pickup and drop service?",
    answer:
      "Yes, we provide free pickup and drop service for all car service packages within a 10km radius of our Thane and Mumbai workshops. For distances beyond that, a nominal convenience fee might apply.",
  },
  {
    question: "How do I know the estimate is fair?",
    answer:
      "We use standardized labor rates and genuine part prices as per OEM catalogs. Every estimate is backed by a digital inspection report with photos of parts that need attention, so you can see why we recommended a repair.",
  },
  {
    question: "Do you use genuine parts?",
    answer:
      "Absolutely. We only use Genuine OES (Original Equipment Supplier) or OEM (Original Equipment Manufacturer) parts. Brands we use include Bosch, Valeo, Brembo, and specific genuine parts for brands like Maruti, Honda, Hyundai, BMW, and Audi.",
  },
  {
    question: "How long does a regular service take?",
    answer:
      "A standard periodic service (Basic Care) usually takes about 4-5 hours. If your car requires additional repairs identified during inspection, it may take longer. We always provide a time estimate before starting.",
  },
  {
    question: "Do you handle insurance for denting/painting?",
    answer:
      "Yes, we assist with insurance claims for all major insurance providers in India. We help with the survey process, documentation, and coordination to ensure a smooth cashless or reimbursement experience.",
  },
  {
    question: "What areas do you serve in Mumbai/Thane?",
    answer:
      "We primarily serve Thane West & East, Mulund, Bhandup, Kanjurmarg, Powai, Airoli, Vashi, and Ghodbunder Road. We also have breakdown assistance coverage for most parts of Navi Mumbai.",
  },
  {
    question: "Do you provide warranty on your services?",
    answer:
      "Yes, we provide a 6-month or 5,000km warranty (whichever is earlier) on technical work and a 1-year warranty on paint quality (against fading/peeling). Specific electrical parts may carry manufacturer-only warranty.",
  },
  {
    question: "Can I get updates on WhatsApp?",
    answer:
      "Yes! We pride ourselves on transparency. You will receive a WhatsApp message when your car is picked up, another when the inspection is done with photos/videos of issues, and regular progress updates throughout the day.",
  },
  {
    question: "What if my car breaks down at night?",
    answer:
      "We provide 24/7 Roadside Assistance for jump-starts, flat tyres, and towing. Simply call our emergency hotline, and our nearest mobile technician or tow truck will be dispatched to your location.",
  },
  {
    question: "Do you service all car brands?",
    answer:
      "Yes, our technicians are trained to handle all major Indian and international brands including Maruti Suzuki, Hyundai, Honda, Toyota, Mahindra, Tata, Kia, MG, Volkswagen, Skoda, and luxury brands like BMW, Audi, and Mercedes.",
  },
];

export const metadata: Metadata = {
  title: "FAQs | TorqueCare Auto Garage",
  description:
    "Common questions about car servicing, genuine parts, pickup & drop, and warranty at TorqueCare Mumbai.",
};

export default function FAQPage() {
  return (
    <div className="pt-32 pb-24">
      <div className="container-custom">
        <div className="max-w-3xl mx-auto space-y-16">
          <div className="text-center space-y-6">
            <h1 className="text-5xl font-bold text-primary">
              Frequently Asked Questions
            </h1>
            <p className="text-xl text-muted leading-relaxed">
              Got questions about our car service? We've answered the most
              common ones here. If you can't find what you're looking for, feel
              free to contact us.
            </p>
          </div>

          <FAQAccordion items={FAQS} />

          {/* Still have questions? */}
          <div className="bg-gray-50 p-10 rounded-3xl border border-gray-100 text-center space-y-8">
            <div className="space-y-2">
              <h3 className="text-2xl font-bold text-primary">
                Still have questions?
              </h3>
              <p className="text-muted">
                Our service advisors are happy to help you with specific
                queries.
              </p>
            </div>

            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="tel:+919876543210"
                className="btn-primary flex items-center gap-2"
              >
                <Phone size={18} /> Call Us Now
              </a>
              <a
                href="https://wa.me/919876543210"
                className="btn-outline flex items-center gap-2"
              >
                <MessageSquare size={18} /> WhatsApp Message
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
