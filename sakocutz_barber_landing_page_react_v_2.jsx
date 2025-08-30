import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, MapPin, Instagram, Facebook, Clock, Mail, Sparkles, Star, CalendarDays } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

// --- Helper components ---
const Container = ({ children, className = "" }) => (
  <div className={`mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 ${className}`}>{children}</div>
);

const SectionTitle = ({ eyebrow, title, subtitle }) => (
  <div className="text-center mb-10">
    {eyebrow && (
      <p className="uppercase tracking-widest text-xs font-semibold text-gray-500">{eyebrow}</p>
    )}
    <h2 className="text-3xl sm:text-4xl font-extrabold mt-2">{title}</h2>
    {subtitle && <p className="text-gray-600 mt-2 max-w-2xl mx-auto">{subtitle}</p>}
  </div>
);

// --- Data ---
const services = [
  { name: "Precision Cut", price: "$35", desc: "Clean fade or scissor cut tailored to your head shape." },
  { name: "Skin Fade", price: "$40", desc: "Razor-sharp gradients with detailed finish." },
  { name: "Beard Trim + Line", price: "$20", desc: "Steam, shape, and crispy line-up." },
  { name: "Cut + Beard Combo", price: "$50", desc: "Best value—full transformation." },
  { name: "Hot Towel Shave", price: "$30", desc: "Classic straight-razor shave with hot towel treatment." },
  { name: "Kids Cut (under 12)", price: "$25", desc: "Patience, precision, and fresh styles." },
];

const testimonials = [
  {
    name: "Marcus P.",
    quote:
      "Best fade I’ve had in years. Attention to detail is crazy—left feeling brand new.",
  },
  {
    name: "Jordan S.",
    quote:
      "Booked last-minute and he still took his time. Lined my beard perfectly.",
  },
  {
    name: "Alex R.",
    quote:
      "Clean shop vibes, on-time, and professional. 10/10 recommending to the boys.",
  },
];

const gallery = [
  "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?q=80&w=1400&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1400&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=1400&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1553991802-0d61190aa692?q=80&w=1400&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1560743641-3914f2c45636?q=80&w=1400&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1532339142463-fd0a8979791a?q=80&w=1400&auto=format&fit=crop",
];

export default function SakocutzLanding() {
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    // Hook up to your form endpoint or email service (Formspree, Resend, etc.)
    setTimeout(() => setSending(false), 1200);
  };

  return (
    <div className="font-sans text-gray-900">
      {/* NAVBAR */}
      <header className="sticky top-0 z-40 backdrop-blur bg-white/80 border-b">
        <Container className="flex items-center justify-between h-16">
          <a href="#home" className="flex items-center gap-2 font-bold text-lg">
            <img src="/logo-sakocutz.png" alt="Sakocutz Logo" className="h-8 w-auto" />
          </a>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a href="#services" className="hover:text-gray-700">Services</a>
            <a href="#gallery" className="hover:text-gray-700">Gallery</a>
            <a href="#about" className="hover:text-gray-700">About</a>
            <a href="#booking" className="hover:text-gray-700">Book</a>
            <a href="#contact" className="hover:text-gray-700">Contact</a>
          </nav>
          <div className="flex items-center gap-2">
            <Button asChild className="rounded-2xl">
              <a href="#booking">Book Now</a>
            </Button>
          </div>
        </Container>
      </header>

      {/* HERO */}
      <section id="home" className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(0,0,0,0.06),transparent_50%)]" />
        <Container className="py-16 sm:py-24">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gray-100 text-xs tracking-wide font-medium">
                <Sparkles className="h-4 w-4" />
                Chicago Southland • Tinley Park
              </div>
              <h1 className="text-4xl sm:text-5xl font-black leading-tight mt-4">
                Stay Sharp. Look Clean. <span className="text-gray-500">Feel Legendary.</span>
              </h1>
              <p className="mt-4 text-gray-600 max-w-xl">
                Premium barber services with precision fades, detailed line-ups, and classic shaves. On-time appointments, crisp results, and an elevated experience.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button asChild className="rounded-2xl">
                  <a href="#booking">Book an Appointment</a>
                </Button>
                <Button asChild variant="outline" className="rounded-2xl">
                  <a href="#services">See Services & Prices</a>
                </Button>
              </div>
              <div className="mt-6 flex items-center gap-4 text-sm text-gray-600">
                <div className="flex items-center gap-1"><Clock className="h-4 w-4" /> Open by appointment</div>
                <div className="flex items-center gap-1"><MapPin className="h-4 w-4" /> Tinley Park, IL</div>
                <div className="flex items-center gap-1"><Phone className="h-4 w-4" /> (555) 123‑4567</div>
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <div className="relative aspect-[4/5] md:aspect-[5/6] rounded-3xl overflow-hidden shadow-xl">
                <img
                  alt="Fresh fade at Sakocutz"
                  className="absolute inset-0 h-full w-full object-cover"
                  src="https://images.unsplash.com/photo-1559599101-f09722fb4948?q=80&w=1400&auto=format&fit=crop"
                />
              </div>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* SERVICES, GALLERY, ABOUT, BOOKING, TESTIMONIALS, CONTACT, FOOTER remain unchanged */}
    </div>
  );
}
