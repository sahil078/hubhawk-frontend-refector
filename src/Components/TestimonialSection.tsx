"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

function TestimonialSection() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const testimonials = [
    {
      quote:
        "From editorial to creative, the team helped me refine my ideas while staying true to my vision. Their professionalism and dedication made the entire publishing process smooth and creatively fulfilling.",
      author: "Simran",
      book: "Like A Summer Song",
      image: "/placeholder.svg?height=80&width=80",
      rating: 5,
    },
    {
      quote:
        "The marketing strategy they developed for my book exceeded all expectations. My book became a bestseller within weeks of launch.",
      author: "Michael Chen",
      book: "Digital Dreams",
      image: "/placeholder.svg?height=80&width=80",
      rating: 5,
    },
    {
      quote:
        "Their cover design and social media campaigns transformed my book's visibility. I couldn't be happier with the results.",
      author: "Sarah Williams",
      book: "Midnight Stories",
      image: "/placeholder.svg?height=80&width=80",
      rating: 5,
    },
  ];

  return (
    <div>
      <section className="py-20 px-6 bg-pink-500">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
              Success Stories
            </h2>
            <div className="w-24 h-1 bg-white rounded-full mx-auto"></div>
          </motion.div>

          <div className="relative max-w-4xl mx-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentTestimonial}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.5 }}
                className="bg-white rounded-2xl p-8 lg:p-12 shadow-xl"
              >
                <div className="text-center mb-8">
                  <div className="flex justify-center mb-4">
                    {[...Array(testimonials[currentTestimonial].rating)].map(
                      (_, i) => (
                        <Star
                          key={i}
                          className="w-6 h-6 fill-yellow-400 text-yellow-400"
                        />
                      )
                    )}
                  </div>
                  <blockquote className="text-xl lg:text-2xl text-gray-700 italic leading-relaxed">
                    `{testimonials[currentTestimonial].quote}`
                  </blockquote>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <Image
                      src={
                        testimonials[currentTestimonial].image ||
                        "/placeholder.svg"
                      }
                      alt={testimonials[currentTestimonial].author}
                      width={60}
                      height={60}
                      className="rounded-full"
                    />
                    <div>
                      <h4 className="text-lg font-bold text-gray-800">
                        {testimonials[currentTestimonial].author}
                      </h4>
                      <p className="text-gray-600">
                        Author of `{testimonials[currentTestimonial].book}
                      </p>
                    </div>
                  </div>

                  <div className="flex space-x-2">
                    <button
                      onClick={() =>
                        setCurrentTestimonial(
                          (prev) =>
                            (prev - 1 + testimonials.length) %
                            testimonials.length
                        )
                      }
                      className="w-10 h-10 bg-gray-100 hover:bg-gray-200 rounded-full flex items-center justify-center transition-colors"
                    >
                      <ChevronLeft className="w-5 h-5 text-gray-600" />
                    </button>
                    <button
                      onClick={() =>
                        setCurrentTestimonial(
                          (prev) => (prev + 1) % testimonials.length
                        )
                      }
                      className="w-10 h-10 bg-gray-100 hover:bg-gray-200 rounded-full flex items-center justify-center transition-colors"
                    >
                      <ChevronRight className="w-5 h-5 text-gray-600" />
                    </button>
                  </div>
                </div>

                <div className="flex justify-center space-x-2 mt-6">
                  {testimonials.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentTestimonial(index)}
                      className={`w-2 h-2 rounded-full transition-colors ${
                        index === currentTestimonial
                          ? "bg-pink-500"
                          : "bg-gray-300"
                      }`}
                    />
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>
    </div>
  );
}
export default TestimonialSection;
