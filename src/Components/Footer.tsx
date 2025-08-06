import { BookOpen } from "lucide-react";
import Link from "next/link";
import React from "react";

function Footer() {
  return (
    <div>
      <footer className="bg-gray-100 text-gray-800 py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="flex items-center space-x-3 mb-6">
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
              <p className="text-gray-600 leading-relaxed">
                Transforming manuscripts into bestsellers through innovative
                marketing, stunning design, and strategic publishing solutions.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-bold mb-6 text-slate-900">
                Services
              </h3>
              <ul className="space-y-3 text-gray-600">
                {[
                  "Book Marketing",
                  "Cover Design",
                  "Social Media",
                  "Amazon SEO",
                  "Author Branding",
                ].map((item) => (
                  <li key={item}>
                    <Link
                      href="#"
                      className="hover:text-slate-900 transition-colors"
                    >
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-bold mb-6 text-slate-900">Company</h3>
              <ul className="space-y-3 text-gray-600">
                {["About Us", "Portfolio", "Blog", "Careers", "Contact"].map(
                  (item) => (
                    <li key={item}>
                      <Link
                        href="#"
                        className="hover:text-slate-900 transition-colors"
                      >
                        {item}
                      </Link>
                    </li>
                  )
                )}
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-bold mb-6 text-slate-900">
                Stay Connected
              </h3>
              <p className="text-gray-600 mb-4">
                Get publishing tips and industry insights delivered to your
                inbox.
              </p>
              <div className="flex mb-6">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-3 rounded-l-lg border border-gray-300 focus:outline-none focus:border-slate-900"
                />
                <button className="bg-slate-900 text-white px-6 py-3 rounded-r-lg hover:bg-slate-800 transition-colors">
                  Subscribe
                </button>
              </div>
              <div className="flex space-x-4">
                {["Instagram", "LinkedIn", "Twitter"].map((social) => (
                  <a
                    key={social}
                    href="#"
                    className="w-10 h-10 bg-gray-200 rounded-lg flex items-center justify-center hover:bg-slate-900 hover:text-white transition-colors"
                  >
                    <span className="text-sm font-medium">{social[0]}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="border-t border-gray-300 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-600 mb-4 md:mb-0">
              © 2024 BookCraft Creative Agency. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm">
              <Link
                href="#"
                className="text-gray-600 hover:text-slate-900 transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                href="#"
                className="text-gray-600 hover:text-slate-900 transition-colors"
              >
                Terms of Service
              </Link>
              <Link
                href="#"
                className="text-gray-600 hover:text-slate-900 transition-colors"
              >
                Cookie Policy
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
export default Footer;
