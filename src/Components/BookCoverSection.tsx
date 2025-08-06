import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import book1 from "./Assets/book1.webp";
import book2 from "./Assets/book2.webp";
import book3 from "./Assets/book3.webp";
import book4 from "./Assets/book4.webp";
import book5 from "./Assets/book5.webp";

function BookCoverSection() {

  // Sample book cover data
  const bookCovers = [
    {
      title: "Celebrity",
      author: "Tomson Robert",
      image: book1,
      price: "$19.99",
    },
    {
      title: "My Belong",
      author: "Shuchi Lavira",
      image: book2,
      price: "$24.99",
    },
    {
      title: "Wastra",
      author: "Rohan Kailasam",
      image: book3,
      price: "$22.99",
    },
    {
      title: "Rise of the Fallen",
      author: "Abhishek Krishnan",
      image: book4,
      price: "$26.99",
    },
    {
      title: "make the world a better place",
      author: "Abhishek Krishnan",
      image: book5,
      price: "$26.99",
    },
    {
      title: "My Belong",
      author: "Shuchi Lavira",
      image: book2,
      price: "$24.99",
    },
    {
      title: "Wastra",
      author: "Rohan Kailasam",
      image: book3,
      price: "$22.99",
    },
  ];

  return (
    <div>
      <section className="py-20 px-6 bg-orange-300">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="flex items-center justify-between mb-12"
          >
            <div>
              <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-2">
                Our Client Work
              </h2>
              <div className="w-24 h-1 bg-slate-900 rounded-full"></div>
            </div>
            <div className="text-4xl">📚</div>
          </motion.div>

          <h3 className="text-2xl font-bold text-slate-900 mb-8">
            Book Covers
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {bookCovers.map((book, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="bg-white rounded-xl p-4 shadow-lg mb-4 hover:shadow-xl transition-shadow">
                  <Image
                    src={book.image || "/placeholder.svg"}
                    alt={book.title}
                    width={200}
                    height={300}
                    className="w-full h-80 object-cover rounded-lg"
                  />
                </div>
                <button className="bg-white text-slate-900 px-6 py-2 rounded-lg font-semibold hover:bg-gray-100 transition-colors shadow-sm">
                  Buy Now - {book.price}
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
export default BookCoverSection;
