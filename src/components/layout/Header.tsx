"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Phone, MessageSquare, Menu, X, Car } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/services" },
  { name: "Pricing", href: "/pricing" },
  { name: "About", href: "/about" },
  { name: "FAQ", href: "/faq" },
  { name: "Resources", href: "/resources" },
  { name: "Contact", href: "/contact" },
];

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-md py-3"
          : "bg-transparent py-5",
      )}
    >
      <div className="container-custom flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="bg-accent p-2 rounded-lg group-hover:rotate-12 transition-transform">
            <Car className="text-white w-6 h-6" />
          </div>
          <div className="flex flex-col">
            <span
              className={cn(
                "text-xl font-bold leading-tight",
                isScrolled ? "text-primary" : "text-primary",
              )}
            >
              TorqueCare
            </span>
            <span className="text-[10px] font-medium tracking-widest text-accent uppercase">
              Auto Garage
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-semibold text-primary hover:text-accent transition-colors"
            >
              {link.name}
            </Link>
          ))}
          <Link
            href="/contact#booking"
            className="btn-primary py-2 px-5 text-sm"
          >
            Book Service
          </Link>
        </nav>

        {/* Mobile Nav Toggle */}
        <button
          className="lg:hidden p-2 text-primary focus:outline-none"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={cn(
          "lg:hidden fixed inset-0 z-40 bg-white transition-transform duration-300 ease-in-out transform",
          isMenuOpen ? "translate-x-0" : "translate-x-full",
        )}
      >
        <div className="flex flex-col h-full pt-24 px-6 gap-6">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-2xl font-bold text-primary border-b border-gray-100 pb-2"
              onClick={() => setIsMenuOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <div className="flex flex-col gap-4 mt-8">
            <Link
              href="/contact#booking"
              className="btn-primary text-center py-4"
              onClick={() => setIsMenuOpen(false)}
            >
              Book Service
            </Link>
            <div className="flex justify-between gap-4">
              <a
                href="tel:+919876543210"
                className="flex-1 flex items-center justify-center gap-2 bg-primary text-white py-4 rounded-md font-bold"
              >
                <Phone size={20} /> Call Now
              </a>
              <a
                href="https://wa.me/919876543210"
                className="flex-1 flex items-center justify-center gap-2 bg-green-600 text-white py-4 rounded-md font-bold"
              >
                <MessageSquare size={20} /> WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
