"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import auther1 from './Assets/Auther1.webp';
import auther2 from './Assets/Auther21.webp';
import auther3 from './Assets/auther3.webp';

function AutherSection() {
  const [currentAuthor, setCurrentAuthor] = useState(0);

  const authors = [
    {
      name: "Rohan Kailasam",
      image: auther2,
      genre: "Fiction",
    },
    {
      name: "Harsha",
      image: auther2,
      genre: "Romance",
    },
    {
      name: "Prabhu Subramanian",
      image: auther3,
      genre: "Thriller",
    },
    {
      name: "Priya Sharma",
      image: auther1,
      genre: "Fantasy",
    },
  ];
  return (
    <div>
      <section className="py-20 px-6 bg-teal-500">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="flex items-center justify-between mb-12"
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-white">
              Authors We Work With
            </h2>
            <div className="text-4xl">👥</div>
          </motion.div>

          <div className="relative">
            <div className="flex gap-6 overflow-hidden">
              {authors
                .slice(currentAuthor, currentAuthor + 4)
                .map((author, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex-shrink-0 text-center"
                  >
                    <div className="w-64 h-64 rounded-xl overflow-hidden shadow-lg mb-4 bg-white">
                      <Image
                        src={author.image || "/placeholder.svg"}
                        alt={author.name}
                        width={256}
                        height={256}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <h3 className="text-xl font-bold text-white">
                      {author.name}
                    </h3>
                    <p className="text-teal-100">{author.genre} Author</p>
                  </motion.div>
                ))}
            </div>

            <button
              onClick={() => setCurrentAuthor(Math.max(0, currentAuthor - 1))}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 rounded-full p-2 transition-colors"
            >
              <ChevronLeft className="w-6 h-6 text-white" />
            </button>
            <button
              onClick={() =>
                setCurrentAuthor(
                  Math.min(authors.length - 4, currentAuthor + 1)
                )
              }
              className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 rounded-full p-2 transition-colors"
            >
              <ChevronRight className="w-6 h-6 text-white" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
export default AutherSection;
