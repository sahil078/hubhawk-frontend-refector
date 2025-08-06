import React from "react";
import { motion, AnimatePresence } from "framer-motion";

function ServicesSection() {
  const services = [
    {
      name: "Ghost Writing",
      icon: "✍️",
      description: "Professional writing services",
    },
    {
      name: "Editing",
      icon: "📝",
      description: "Comprehensive manuscript editing",
    },
    {
      name: "Literary Representation",
      icon: "🤝",
      description: "Agent and publisher connections",
    },
    {
      name: "Book Cover Design",
      icon: "🎨",
      description: "Eye-catching cover designs",
    },
    {
      name: "Bookstore Promotion",
      icon: "🏪",
      description: "Retail placement strategies",
    },
    {
      name: "Amazon Marketing",
      icon: "📦",
      description: "E-commerce optimization",
    },
    {
      name: "Book Trailers",
      icon: "🎬",
      description: "Cinematic book promotions",
    },
    {
      name: "Social Media",
      icon: "📱",
      description: "Digital marketing campaigns",
    },
    { name: "Beta Reading", icon: "👥", description: "Pre-launch feedback" },
    {
      name: "Website Development",
      icon: "💻",
      description: "Author platform creation",
    },
  ];
  
  return (
    <div>
      <section className="py-20 px-6 bg-slate-900">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
              What We Create
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Comprehensive solutions to transform your manuscript into a
              bestselling phenomenon
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`p-6 rounded-xl text-center transition-all duration-300 hover:scale-105 ${
                  index === 8
                    ? "bg-yellow-500 text-slate-900"
                    : "bg-white/10 text-white hover:bg-white/20"
                }`}
              >
                <div className="text-3xl mb-4">{service.icon}</div>
                <h3 className="font-bold text-sm mb-2">{service.name}</h3>
                <p
                  className={`text-xs ${
                    index === 8 ? "text-slate-700" : "text-gray-300"
                  }`}
                >
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
export default ServicesSection;
