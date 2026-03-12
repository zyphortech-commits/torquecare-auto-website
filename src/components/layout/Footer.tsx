import Link from "next/link";
import {
  Car,
  Phone,
  Mail,
  MapPin,
  Facebook,
  Instagram,
  Twitter,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-primary text-white pt-16 pb-8">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-2">
              <div className="bg-accent p-2 rounded-lg">
                <Car className="text-white w-6 h-6" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold leading-tight">
                  TorqueCare
                </span>
                <span className="text-[10px] font-medium tracking-widest text-accent uppercase">
                  Auto Garage
                </span>
              </div>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed">
              Mumbai's most trusted car repair & service center. We provide
              transparent, fast, and high-quality solutions for all vehicle
              brands.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="p-2 bg-white/10 rounded-full hover:bg-accent transition-colors"
              >
                <Facebook size={18} />
              </a>
              <a
                href="#"
                className="p-2 bg-white/10 rounded-full hover:bg-accent transition-colors"
              >
                <Instagram size={18} />
              </a>
              <a
                href="#"
                className="p-2 bg-white/10 rounded-full hover:bg-accent transition-colors"
              >
                <Twitter size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4">
              <li>
                <Link
                  href="/services"
                  className="text-gray-400 hover:text-accent transition-colors"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/pricing"
                  className="text-gray-400 hover:text-accent transition-colors"
                >
                  Pricing Packages
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-gray-400 hover:text-accent transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/faq"
                  className="text-gray-400 hover:text-accent transition-colors"
                >
                  FAQs
                </Link>
              </li>
              <li>
                <Link
                  href="/resources"
                  className="text-gray-400 hover:text-accent transition-colors"
                >
                  Maintenance Tips
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-bold mb-6">Our Services</h4>
            <ul className="space-y-4">
              <li>
                <Link
                  href="/services/general-service"
                  className="text-gray-400 hover:text-accent transition-colors"
                >
                  General Servicing
                </Link>
              </li>
              <li>
                <Link
                  href="/services/brake-clutch"
                  className="text-gray-400 hover:text-accent transition-colors"
                >
                  Brake & Clutch Repair
                </Link>
              </li>
              <li>
                <Link
                  href="/services/ac-electrical"
                  className="text-gray-400 hover:text-accent transition-colors"
                >
                  AC & Electrical
                </Link>
              </li>
              <li>
                <Link
                  href="/services/denting-painting"
                  className="text-gray-400 hover:text-accent transition-colors"
                >
                  Denting & Painting
                </Link>
              </li>
              <li>
                <Link
                  href="/services/car-detailing"
                  className="text-gray-400 hover:text-accent transition-colors"
                >
                  Full Car Detailing
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-bold mb-6">Get In Touch</h4>
            <ul className="space-y-4">
              <li className="flex gap-3">
                <MapPin className="text-accent shrink-0" size={20} />
                <span className="text-gray-400 text-sm">
                  Shop No. 12, Main Road, Near Station, Thane (W), Mumbai -
                  400601
                </span>
              </li>
              <li className="flex gap-3">
                <Phone className="text-accent shrink-0" size={20} />
                <a
                  href="tel:+919876543210"
                  className="text-gray-400 hover:text-accent text-sm"
                >
                  +91 98765 43210
                </a>
              </li>
              <li className="flex gap-3">
                <Mail className="text-accent shrink-0" size={20} />
                <a
                  href="mailto:service@torquecare.com"
                  className="text-gray-400 hover:text-accent text-sm"
                >
                  service@torquecare.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-xs">
            © {new Date().getFullYear()} TorqueCare Auto Garage. All rights
            reserved.
          </p>
          <div className="flex gap-6">
            <Link
              href="/privacy"
              className="text-gray-500 hover:text-accent text-xs"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="text-gray-500 hover:text-accent text-xs"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
