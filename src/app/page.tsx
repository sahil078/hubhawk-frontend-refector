"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, BookOpen } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import HeroSection from "@/Components/HeroSection";
import TrustBySection from "@/Components/TrustBySection";
import ServicesSection from "@/Components/ServicesSection";
import WhyUsSection from "@/Components/WhyUsSection";
import SocialMediaSection from "@/Components/SocialMediaSection";
import BookTrailersSection from "@/Components/BookTrailersSection";
import BookCoverSection from "@/Components/BookCoverSection";
import AutherSection from "@/Components/AutherSection";
import TestimonialSection from "@/Components/TestimonialSection";
import CallToAction from "@/Components/CallToAction";
import Footer from "@/Components/Footer";

export default function HomePage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="fixed top-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-sm border-b border-gray-100 shadow-sm"
      >
        <nav className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-slate-900 rounded-lg flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="text-xl font-bold text-slate-900">
                HubHawks
              </span>
              <p className="text-xs text-gray-500 font-medium">
                X Audiable
              </p>
            </div>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            {["Home", "About", "Services", "Portfolio", "Contact"].map(
              (item) => (
                <Link
                  key={item}
                  href="#"
                  className="text-gray-700 hover:text-slate-900 font-medium transition-colors"
                >
                  {item}
                </Link>
              )
            )}
            <button className="bg-slate-900 text-white px-6 py-2 rounded-lg font-medium hover:bg-slate-800 transition-colors">
              Get Started
            </button>
          </div>

          <button
            className="md:hidden p-2 rounded-lg hover:bg-gray-100"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white border-t border-gray-100"
            >
              <div className="px-6 py-4 space-y-4">
                {["Home", "About", "Services", "Portfolio", "Contact"].map(
                  (item) => (
                    <Link
                      key={item}
                      href="#"
                      className="block py-2 text-gray-700 font-medium"
                    >
                      {item}
                    </Link>
                  )
                )}
                <button className="w-full bg-slate-900 text-white px-6 py-3 rounded-lg font-medium">
                  Get Started
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      {/* Hero Section */}
      <HeroSection />

      {/* Trusted By Section */}
      <TrustBySection />

      {/* Services Section */}
      <ServicesSection />

      {/* Why Choose Us Section */}
      <WhyUsSection />

      {/* Social Media Section */}
      <SocialMediaSection />

      {/* Book Trailers Section */}
      <BookTrailersSection />

      {/* Book Covers Section */}
      <BookCoverSection />

      {/* Authors Section */}
      <AutherSection />

      {/* Testimonials Section */}
      <TestimonialSection />

      {/* Call to Action Section */}
      <CallToAction />

      {/* Footer */}
      <Footer />
    </div>
  );
}
