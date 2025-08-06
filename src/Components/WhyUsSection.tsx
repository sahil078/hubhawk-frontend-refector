import React from "react";
import { motion, AnimatePresence } from "framer-motion"


function WhyUsSection() {
  return (
    <div>
      <section className="py-20 px-6 bg-blue-600">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
              Why Choose Us?
            </h2>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              We combine creativity with strategy to deliver exceptional results
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "Compelling Content",
                icon: "✍️",
                desc: "Stories that captivate and convert",
              },
              {
                title: "Strategic Marketing",
                icon: "🎯",
                desc: "Data-driven campaigns that work",
              },
              {
                title: "Visual Excellence",
                icon: "🎨",
                desc: "Designs that stop the scroll",
              },
              {
                title: "Proven Results",
                icon: "📈",
                desc: "Track record of bestsellers",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center text-white"
              >
                <div className="w-16 h-16 bg-white/20 rounded-xl mx-auto mb-6 flex items-center justify-center text-3xl">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold mb-4">{item.title}</h3>
                <p className="text-blue-100 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
export default WhyUsSection;
