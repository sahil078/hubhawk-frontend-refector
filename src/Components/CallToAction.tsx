import React from "react";
import { motion, AnimatePresence } from "framer-motion"
import { Zap } from "lucide-react";

function CallToAction() {
  return (
    <div>
      <section className="py-20 px-6 bg-slate-900">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-4xl lg:text-5xl font-bold text-white mb-8"
          >
            Ready to Write Your Success Story?
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed"
          >
            Join hundreds of authors who have transformed their manuscripts into
            bestselling books. Your publishing journey starts with a single
            conversation.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="flex flex-col sm:flex-row gap-6 justify-center items-center"
          >
            <button className="bg-white text-slate-900 px-10 py-4 rounded-lg text-lg font-bold hover:bg-gray-100 transition-colors flex items-center space-x-2">
              <Zap className="w-5 h-5" />
              <span>Start Your Journey Today</span>
            </button>

            <button className="border-2 border-gray-600 text-white px-10 py-4 rounded-lg text-lg font-semibold hover:border-gray-500 transition-colors">
              View Our Portfolio
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            viewport={{ once: true }}
            className="mt-8 text-gray-400"
          >
            <p className="text-sm">
              ✨ Free consultation • No commitment required • Results guaranteed
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
export default CallToAction;
