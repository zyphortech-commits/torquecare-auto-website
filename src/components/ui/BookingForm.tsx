"use client";

import { useState } from "react";
import {
  Calendar,
  Car,
  Phone,
  User,
  Wrench,
  MessageSquare,
  Loader2,
} from "lucide-react";

const SERVICES = [
  "General Service",
  "Brake & Clutch Repair",
  "AC & Electrical",
  "Denting & Painting",
  "Car Detailing",
  "Others",
];

export default function BookingForm() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    carModel: "",
    service: SERVICES[0],
    date: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("/api/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setSuccess(true);
        setFormData({
          name: "",
          phone: "",
          carModel: "",
          service: SERVICES[0],
          date: "",
          message: "",
        });
      }
    } catch (error) {
      console.error("Booking error:", error);
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="text-center py-12 space-y-6">
        <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4 animate-bounce">
          <Loader2 size={40} className="animate-spin" />
        </div>
        <h3 className="text-2xl font-bold text-primary">Booking Received!</h3>
        <p className="text-muted max-w-xs mx-auto">
          Our team will call you at{" "}
          <span className="font-bold text-primary">{formData.phone}</span>{" "}
          within 15 minutes to confirm your slot.
        </p>
        <button
          onClick={() => setSuccess(false)}
          className="text-accent font-bold underline"
        >
          Book another car
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid md:grid-cols-2 gap-6">
        {/* Name */}
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase tracking-widest text-muted flex items-center gap-2">
            <User size={14} className="text-accent" /> Full Name
          </label>
          <input
            required
            type="text"
            placeholder="John Doe"
            className="w-full bg-gray-50 border border-gray-100 rounded-lg px-4 py-3 focus:ring-2 focus:ring-accent focus:border-transparent outline-none transition-all"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />
        </div>

        {/* Phone */}
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase tracking-widest text-muted flex items-center gap-2">
            <Phone size={14} className="text-accent" /> Phone Number
          </label>
          <input
            required
            type="tel"
            placeholder="+91 98765 43210"
            className="w-full bg-gray-50 border border-gray-100 rounded-lg px-4 py-3 focus:ring-2 focus:ring-accent focus:border-transparent outline-none transition-all"
            value={formData.phone}
            onChange={(e) =>
              setFormData({ ...formData, phone: e.target.value })
            }
          />
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Car Model */}
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase tracking-widest text-muted flex items-center gap-2">
            <Car size={14} className="text-accent" /> Car Model
          </label>
          <input
            required
            type="text"
            placeholder="e.g. Honda City"
            className="w-full bg-gray-50 border border-gray-100 rounded-lg px-4 py-3 focus:ring-2 focus:ring-accent focus:border-transparent outline-none transition-all"
            value={formData.carModel}
            onChange={(e) =>
              setFormData({ ...formData, carModel: e.target.value })
            }
          />
        </div>

        {/* Service Type */}
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase tracking-widest text-muted flex items-center gap-2">
            <Wrench size={14} className="text-accent" /> Service Required
          </label>
          <select
            className="w-full bg-gray-50 border border-gray-100 rounded-lg px-4 py-3 focus:ring-2 focus:ring-accent focus:border-transparent outline-none transition-all appearance-none"
            value={formData.service}
            onChange={(e) =>
              setFormData({ ...formData, service: e.target.value })
            }
          >
            {SERVICES.map((service) => (
              <option key={service} value={service}>
                {service}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid md:grid-cols-1 gap-6">
        {/* Preferred Date */}
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase tracking-widest text-muted flex items-center gap-2">
            <Calendar size={14} className="text-accent" /> Preferred Date
          </label>
          <input
            required
            type="date"
            className="w-full bg-gray-50 border border-gray-100 rounded-lg px-4 py-3 focus:ring-2 focus:ring-accent focus:border-transparent outline-none transition-all"
            value={formData.date}
            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
          />
        </div>
      </div>

      {/* Message */}
      <div className="space-y-2">
        <label className="text-xs font-bold uppercase tracking-widest text-muted flex items-center gap-2">
          <MessageSquare size={14} className="text-accent" /> Message (Optional)
        </label>
        <textarea
          rows={3}
          placeholder="Tell us about the issue..."
          className="w-full bg-gray-50 border border-gray-100 rounded-lg px-4 py-3 focus:ring-2 focus:ring-accent focus:border-transparent outline-none transition-all resize-none"
          value={formData.message}
          onChange={(e) =>
            setFormData({ ...formData, message: e.target.value })
          }
        />
      </div>

      <button
        disabled={loading}
        type="submit"
        className="w-full btn-primary py-4 flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed group"
      >
        {loading ? (
          <Loader2 className="animate-spin" />
        ) : (
          <>
            Confirm Booking{" "}
            <Car
              className="group-hover:translate-x-2 transition-transform"
              size={20}
            />
          </>
        )}
      </button>

      <p className="text-center text-[10px] text-muted uppercase tracking-widest">
        No payment required now. Pay only after service.
      </p>
    </form>
  );
}
