import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import mediaImg1 from "./Assets/mediaImg1.webp";
import mediaImg2 from "./Assets/mediaImg2.webp";
import mediaImg3 from "./Assets/mediaImg3.webp";
import mediaImg4 from "./Assets/mediaImg4.webp";

function SocialMediaSection() {
  const [currentSocialPost, setCurrentSocialPost] = useState(0);

  const socialPosts = [
    { image: mediaImg1, likes: "2.3K" },
    { image: mediaImg2, likes: "1.8K" },
    { image: mediaImg3, likes: "3.1K" },
    { image: mediaImg4, likes: "2.7K" },
    { image: mediaImg1, likes: "2.3K" },
    { image: mediaImg2, likes: "1.8K" },
    { image: mediaImg3, likes: "3.1K" },
    { image: mediaImg4, likes: "2.7K" },
  ];
  return (
    <div>
      <section className="py-20 px-6 bg-orange-500">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="flex items-center justify-between mb-12"
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-white">
              Social Media
            </h2>
            <div className="text-4xl">📱</div>
          </motion.div>

          <div className="relative ">
            <div className="flex items-center justify-center gap-6 overflow-hidden">
              {socialPosts
                .slice(currentSocialPost, currentSocialPost + 4)
                .map((post, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex-shrink-0 w-60 h-60 md:w-72 md:h-72 rounded-xl overflow-hidden shadow-lg bg-white"
                  >
                    <Image
                      src={post.image || "/placeholder.svg"}
                      alt={`Social post ${index + 1}`}
                      width={0}
                      height={0}
                      className="w-full h-full object-cover"
                    />
                  </motion.div>
                ))}
            </div>

            <button
              onClick={() =>
                setCurrentSocialPost(Math.max(0, currentSocialPost - 1))
              }
              className="absolute left-[-18] top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 rounded-full p-2 transition-colors"
            >
              <ChevronLeft className="w-6 h-6 text-white" />
            </button>
            <button
              onClick={() =>
                setCurrentSocialPost(
                  Math.min(socialPosts.length - 4, currentSocialPost + 1)
                )
              }
              className="absolute right-[-18] top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 rounded-full p-2 transition-colors"
            >
              <ChevronRight className="w-6 h-6 text-white" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
export default SocialMediaSection;
