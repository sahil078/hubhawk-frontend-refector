import React, { useState } from 'react';
import { motion, AnimatePresence } from "framer-motion"
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import tumbnail1 from './Assets/videocover1.webp';
import tumbnail2 from './Assets/videoCover2.webp';
import tumbnail3 from './Assets/videocover1.webp';


function BookTrailersSection() {
    const [currentTrailer, setCurrentTrailer] = useState(0);

    const bookTrailers = [
        { title: "The Wandering", thumbnail: tumbnail1, views: "2.3M" },
        { title: "Inspira", thumbnail: tumbnail2, views: "1.8M" },
        { title: "Summer Dreams", thumbnail: tumbnail1, views: "3.1M" },
        { title: "Mystery Night", thumbnail: tumbnail3, views: "1.2M" },
        { title: "The Wandering", thumbnail: tumbnail1, views: "2.3M" },
        { title: "Inspira", thumbnail: tumbnail2, views: "1.8M" },
        { title: "Summer Dreams", thumbnail: tumbnail1, views: "3.1M" },
        { title: "Mystery Night", thumbnail: tumbnail3, views: "1.2M" },
      ]
  return (
    <div>
            {/* Book Trailers Section */}
            <section className="py-20 px-6 bg-orange-400">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="flex items-center justify-between mb-12"
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-slate-900">Book Trailers</h2>
            <div className="text-4xl">🎬</div>
          </motion.div>

          <div className="relative">
            <div className="flex items-center justify-center gap-6 overflow-hidden">
              {bookTrailers.slice(currentTrailer, currentTrailer + 3).map((trailer, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex-shrink-0  relative group cursor-pointer"
                >
                  <div className="w-80 h-48  md:w-96 md:h-56 rounded-xl overflow-hidden shadow-lg bg-slate-900">
                    <Image
                      src={trailer.thumbnail || "/placeholder.svg"}
                      alt={trailer.title}
                      width={320}
                      height={192}
                      className="w-full h-full object-cover opacity-80"
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                        <div className="w-0 h-0 border-l-[12px] border-l-slate-900 border-t-[8px] border-t-transparent border-b-[8px] border-b-transparent ml-1"></div>
                      </div>
                    </div>
                    <div className="absolute bottom-4 left-4 text-white">
                      <p className="font-semibold">{trailer.title}</p>
                      <p className="text-sm opacity-80">{trailer.views} views</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            <button
              onClick={() => setCurrentTrailer(Math.max(0, currentTrailer - 1))}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 rounded-full p-2 transition-colors"
            >
              <ChevronLeft className="w-6 h-6 text-white" />
            </button>
            <button
              onClick={() => setCurrentTrailer(Math.min(bookTrailers.length - 3, currentTrailer + 1))}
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
export default BookTrailersSection;