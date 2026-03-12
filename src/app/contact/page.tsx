import { Metadata } from "next";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageSquare,
  Facebook,
  Instagram,
  Twitter,
} from "lucide-react";
import BookingForm from "@/components/ui/BookingForm";

export const metadata: Metadata = {
  title: "Contact & Book Online | TorqueCare Auto Garage",
  description:
    "Visit our Thane workshop or book a car service online. Free pickup and drop available across Mumbai and Thane.",
};

export default function ContactPage() {
  return (
    <div className="pt-32 pb-24">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Contact Details */}
          <div className="space-y-12">
            <div className="space-y-6">
              <h1 className="text-5xl font-bold text-primary">Get In Touch</h1>
              <p className="text-xl text-muted leading-relaxed">
                Whether you have a specific repair query or want to book a
                routine service, our team is ready to assist you.
              </p>
            </div>

            <div className="grid gap-8">
              <div className="flex gap-6">
                <div className="bg-accent/10 p-4 rounded-2xl text-accent shrink-0 h-fit">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-primary mb-1">
                    Our Workshop
                  </h4>
                  <p className="text-muted text-sm leading-relaxed">
                    Shop No. 12, Main Road, Near Station,
                    <br />
                    Thane (W), Mumbai - 400601,
                    <br />
                    Maharashtra, India
                  </p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="bg-secondary/10 p-4 rounded-2xl text-secondary shrink-0 h-fit">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-primary mb-1">
                    Phone Number
                  </h4>
                  <p className="text-muted text-sm">
                    +91 98765 43210 (Service)
                  </p>
                  <p className="text-muted text-sm">
                    +91 22 2345 6789 (Support)
                  </p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="bg-orange-50 p-4 rounded-2xl text-orange-600 shrink-0 h-fit">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-primary mb-1">
                    Email Address
                  </h4>
                  <p className="text-muted text-sm">service@torquecare.com</p>
                  <p className="text-muted text-sm">careers@torquecare.com</p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="bg-green-50 p-4 rounded-2xl text-green-600 shrink-0 h-fit">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-primary mb-1">
                    Working Hours
                  </h4>
                  <p className="text-muted text-sm font-bold">
                    Mon - Sun: 8:00 AM - 9:00 PM
                  </p>
                  <p className="text-muted text-xs">
                    Emergency Roadside Assistance: 24/7 Available
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-bold text-primary uppercase tracking-widest text-xs">
                Follow Us
              </h4>
              <div className="flex gap-4">
                {[Facebook, Instagram, Twitter].map((Icon, idx) => (
                  <a
                    key={idx}
                    href="#"
                    className="p-3 bg-gray-50 rounded-xl hover:bg-accent hover:text-white transition-all"
                  >
                    <Icon size={20} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Booking Form Card */}
          <div
            id="booking"
            className="bg-white rounded-3xl border border-gray-100 shadow-2xl p-8 md:p-12 relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-2 h-full bg-accent" />
            <div className="space-y-8">
              <div>
                <h3 className="text-3xl font-bold text-primary mb-2">
                  Book a Service
                </h3>
                <p className="text-muted">
                  Fill in the details below and we'll handle the rest.
                </p>
              </div>
              <BookingForm />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
