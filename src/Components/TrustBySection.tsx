import Image from 'next/image';
import React from 'react';
import { motion } from "framer-motion"
import publisher1 from "./Assets/publisher1.webp";
import publisher2 from "./Assets/publisher2.webp";
import publisher3 from "./Assets/publisher3.webp";

function TrustBySection() {
    const publishers = [
        { id:1, name: "Publisher 1", src: publisher1 },
        { id:2, name: "Publisher 2", src: publisher2 },
        { id:3, name: "Publisher 3", src: publisher3 },
        { id:4, name: "Publisher 4", src: publisher1 },
        { id:5, name: "Publisher 5", src: publisher2 },
    ];  
  return (
    <div>
      <section className="py-16 px-6 bg-white">
        <div className="max-w-7xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-2xl font-bold text-slate-900 mb-12"
          >
            Trusted by Leading Publishers & Authors
          </motion.h2>
          <div className="flex flex-wrap justify-center items-center gap-12">
            {publishers.map(({ id, name, src }) => (
              <motion.div
                key={id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: id * 0.1 }}
                viewport={{ once: true }}
                className="hover:opacity-80 transition-opacity duration-300"
              >
                <div className="w-40 h-20 md:w-48 md:h-24 relative"> 
                  <Image
                    src={src}
                    alt={`Publisher ${name}`}
                    fill
                    sizes="(max-width: 768px) 160px, 192px"
                    className="object-contain"
                    quality={100}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default TrustBySection;