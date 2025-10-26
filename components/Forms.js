import Link from "next/link";
import React, { useState } from "react";

export default function Forms() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 rounded-lg mt-10 mb-8 bg-white/95 backdrop-blur-lg border-b border-green-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          

          {/* Desktop Menu */}
          <ul className="hidden lg:flex items-center space-x-1">
            <li>
              <Link 
                href="/track" 
                className="group relative px-4 py-2 text-gray-700 hover:text-green-600 font-semibold transition-all duration-300 rounded-lg hover:bg-green-50"
              >
                Home Energy
                <span className="absolute left-0 bottom-0 h-0.5 w-full bg-gradient-to-r from-green-600 to-emerald-600 origin-bottom-right transform scale-x-0 transition-transform duration-300 group-hover:scale-x-100 group-hover:origin-bottom-left"></span>
              </Link>
            </li>
            <li>
              <Link 
                href="/transport" 
                className="group relative px-4 py-2 text-gray-700 hover:text-green-600 font-semibold transition-all duration-300 rounded-lg hover:bg-green-50"
              >
                Transport
                <span className="absolute left-0 bottom-0 h-0.5 w-full bg-gradient-to-r from-green-600 to-emerald-600 origin-bottom-right transform scale-x-0 transition-transform duration-300 group-hover:scale-x-100 group-hover:origin-bottom-left"></span>
              </Link>
            </li>
            <li>
              <Link 
                href="/food" 
                className="group relative px-4 py-2 text-gray-700 hover:text-green-600 font-semibold transition-all duration-300 rounded-lg hover:bg-green-50"
              >
                Food
                <span className="absolute left-0 bottom-0 h-0.5 w-full bg-gradient-to-r from-green-600 to-emerald-600 origin-bottom-right transform scale-x-0 transition-transform duration-300 group-hover:scale-x-100 group-hover:origin-bottom-left"></span>
              </Link>
            </li>
            <li>
              <Link 
                href="/consumption" 
                className="group relative px-4 py-2 text-gray-700 hover:text-green-600 font-semibold transition-all duration-300 rounded-lg hover:bg-green-50"
              >
                Consumption
                <span className="absolute left-0 bottom-0 h-0.5 w-full bg-gradient-to-r from-green-600 to-emerald-600 origin-bottom-right transform scale-x-0 transition-transform duration-300 group-hover:scale-x-100 group-hover:origin-bottom-left"></span>
              </Link>
            </li>
            <li>
              <Link 
                href="/waste" 
                className="group relative px-4 py-2 text-gray-700 hover:text-green-600 font-semibold transition-all duration-300 rounded-lg hover:bg-green-50"
              >
                Waste
                <span className="absolute left-0 bottom-0 h-0.5 w-full bg-gradient-to-r from-green-600 to-emerald-600 origin-bottom-right transform scale-x-0 transition-transform duration-300 group-hover:scale-x-100 group-hover:origin-bottom-left"></span>
              </Link>
            </li>
            <li>
              <Link 
                href="/offset" 
                className="group relative px-4 py-2 text-gray-700 hover:text-green-600 font-semibold transition-all duration-300 rounded-lg hover:bg-green-50"
              >
                Offsets
                <span className="absolute left-0 bottom-0 h-0.5 w-full bg-gradient-to-r from-green-600 to-emerald-600 origin-bottom-right transform scale-x-0 transition-transform duration-300 group-hover:scale-x-100 group-hover:origin-bottom-left"></span>
              </Link>
            </li>
          </ul>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden inline-flex items-center p-2.5 w-11 h-11 justify-center text-gray-700 rounded-xl hover:bg-gradient-to-r hover:from-green-50 hover:to-emerald-50 focus:outline-none focus:ring-2 focus:ring-green-200 transition-all duration-300 shadow-sm hover:shadow-md border border-gray-200"
          >
            <span className="sr-only">Open menu</span>
            <svg
              className={`w-6 h-6 transition-transform duration-300 ${isOpen ? 'rotate-90' : ''}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <div
        className={`lg:hidden transition-all duration-300 ease-in-out overflow-hidden ${
          isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="px-4 pb-4 pt-2 bg-gradient-to-b from-white to-green-50/50">
          <ul className="space-y-1">
            <li>
              <Link
                href="/track"
                className="group flex items-center justify-between px-4 py-3 text-gray-700 hover:text-green-600 font-semibold transition-all duration-300 rounded-xl hover:bg-white hover:shadow-md"
              >
                <span className="flex items-center gap-3">
                  <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                  </svg>
                  Home Energy
                </span>
                <svg className="w-5 h-5 text-gray-400 group-hover:text-green-600 group-hover:translate-x-1 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </li>
            <li>
              <Link
                href="/transport"
                className="group flex items-center justify-between px-4 py-3 text-gray-700 hover:text-green-600 font-semibold transition-all duration-300 rounded-xl hover:bg-white hover:shadow-md"
              >
                <span className="flex items-center gap-3">
                  <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                  </svg>
                  Transport
                </span>
                <svg className="w-5 h-5 text-gray-400 group-hover:text-green-600 group-hover:translate-x-1 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </li>
            <li>
              <Link
                href="/food"
                className="group flex items-center justify-between px-4 py-3 text-gray-700 hover:text-green-600 font-semibold transition-all duration-300 rounded-xl hover:bg-white hover:shadow-md"
              >
                <span className="flex items-center gap-3">
                  <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  </svg>
                  Food
                </span>
                <svg className="w-5 h-5 text-gray-400 group-hover:text-green-600 group-hover:translate-x-1 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </li>
            <li>
              <Link
                href="/consumption"
                className="group flex items-center justify-between px-4 py-3 text-gray-700 hover:text-green-600 font-semibold transition-all duration-300 rounded-xl hover:bg-white hover:shadow-md"
              >
                <span className="flex items-center gap-3">
                  <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                  </svg>
                  Consumption
                </span>
                <svg className="w-5 h-5 text-gray-400 group-hover:text-green-600 group-hover:translate-x-1 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </li>
            <li>
              <Link
                href="/waste"
                className="group flex items-center justify-between px-4 py-3 text-gray-700 hover:text-green-600 font-semibold transition-all duration-300 rounded-xl hover:bg-white hover:shadow-md"
              >
                <span className="flex items-center gap-3">
                  <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                  Waste
                </span>
                <svg className="w-5 h-5 text-gray-400 group-hover:text-green-600 group-hover:translate-x-1 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </li>
            <li>
              <Link
                href="/offset"
                className="group flex items-center justify-between px-4 py-3 text-gray-700 hover:text-green-600 font-semibold transition-all duration-300 rounded-xl hover:bg-white hover:shadow-md"
              >
                <span className="flex items-center gap-3">
                  <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Offsets
                </span>
                <svg className="w-5 h-5 text-gray-400 group-hover:text-green-600 group-hover:translate-x-1 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}