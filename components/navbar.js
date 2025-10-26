"use client";
import React, { useState } from "react";
import Link from "next/link";

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div>
      <nav className="bg-white z-10000 fixed w-full top-0 start-0 border-b border-gray-200 shadow-lg">
        <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
          <Link
            href="/"
            className="flex items-center space-x-3 rtl:space-x-reverse"
          >
            {" "}
            <span className="text-3xl mr-3" role="img" aria-label="leaf">
              🌿
            </span>
            <span className="self-center text-2xl font-semibold whitespace-nowrap">
              EcoTracker
            </span>
          </Link>
        <div className="flex md:order-2 space-x-3 md:space-x-0 rtl:space-x-reverse">
  <button
    data-collapse-toggle="navbar-sticky"
    type="button"
    onClick={() => setIsOpen(!isOpen)}
    className="inline-flex items-center p-2.5 w-11 h-11 justify-center text-gray-700 rounded-xl md:hidden hover:bg-gradient-to-r hover:from-green-50 hover:to-emerald-50 focus:outline-none focus:ring-2 focus:ring-green-200 transition-all duration-300 shadow-sm hover:shadow-md border border-gray-200"
    aria-controls="navbar-sticky"
    aria-expanded={isOpen}
  >
    <span className="sr-only">Open main menu</span>
    <svg
      className={`w-6 h-6 transition-transform duration-300 ${isOpen ? 'rotate-90' : ''}`}
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 17 14"
    >
      <path
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M1 1h15M1 7h15M1 13h15"
      />
    </svg>
  </button>
</div>

{/* Menu items */}
<div
  className={`items-center justify-between w-full md:flex md:w-auto md:order-1 transition-all duration-300 ease-in-out ${
    isOpen 
      ? "flex flex-col absolute top-20 left-0 right-0 mx-4 bg-white/95 backdrop-blur-lg p-6 rounded-2xl shadow-2xl z-50 border border-green-100 animate-slide-down" 
      : "hidden md:flex"
  }`}
  id="navbar-sticky"
>
  <ul className="flex flex-col md:flex-row p-0 md:p-0 w-full md:w-auto font-medium md:space-x-8 space-y-2 md:space-y-0">
    <li className="w-full md:w-auto">
      <a
        href="/"
        className="group relative flex items-center justify-between md:justify-start py-3.5 px-5 md:px-0 md:py-2 rounded-xl md:rounded-none text-gray-700 hover:text-green-600 transition-all duration-300 md:bg-transparent bg-gradient-to-r from-transparent hover:from-green-50 hover:to-emerald-50 md:hover:from-transparent md:hover:to-transparent font-semibold"
      >
        <span className="flex items-center gap-3">
          <svg className="w-5 h-5 text-green-600 md:hidden" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
          </svg>
          Home
        </span>
        <svg className="w-5 h-5 md:hidden text-gray-400 group-hover:text-green-600 group-hover:translate-x-1 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
        <span className="absolute left-0 bottom-0 h-0.5 w-0 md:w-full bg-gradient-to-r from-green-600 to-emerald-600 origin-bottom-right transform scale-x-0 transition-transform duration-300 group-hover:scale-x-100 group-hover:origin-bottom-left hidden md:block"></span>
      </a>
    </li>
    <li className="w-full md:w-auto">
      <a
        href="/track"
        className="group relative flex items-center justify-between md:justify-start py-3.5 px-5 md:px-0 md:py-2 rounded-xl md:rounded-none text-gray-700 hover:text-green-600 transition-all duration-300 md:bg-transparent bg-gradient-to-r from-transparent hover:from-green-50 hover:to-emerald-50 md:hover:from-transparent md:hover:to-transparent font-semibold"
      >
        <span className="flex items-center gap-3">
          <svg className="w-5 h-5 text-green-600 md:hidden" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
          Track
        </span>
        <svg className="w-5 h-5 md:hidden text-gray-400 group-hover:text-green-600 group-hover:translate-x-1 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
        <span className="absolute left-0 bottom-0 h-0.5 w-0 md:w-full bg-gradient-to-r from-green-600 to-emerald-600 origin-bottom-right transform scale-x-0 transition-transform duration-300 group-hover:scale-x-100 group-hover:origin-bottom-left hidden md:block"></span>
      </a>
    </li>
    <li className="w-full md:w-auto">
      <a
        href="/dashboard"
        className="group relative flex items-center justify-between md:justify-start py-3.5 px-5 md:px-0 md:py-2 rounded-xl md:rounded-none text-gray-700 hover:text-green-600 transition-all duration-300 md:bg-transparent bg-gradient-to-r from-transparent hover:from-green-50 hover:to-emerald-50 md:hover:from-transparent md:hover:to-transparent font-semibold"
      >
        <span className="flex items-center gap-3">
          <svg className="w-5 h-5 text-green-600 md:hidden" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 5a1 1 0 011-1h4a1 1 0 011 1v7a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM14 5a1 1 0 011-1h4a1 1 0 011 1v3a1 1 0 01-1 1h-4a1 1 0 01-1-1V5zM4 16a1 1 0 011-1h4a1 1 0 011 1v3a1 1 0 01-1 1H5a1 1 0 01-1-1v-3zM14 13a1 1 0 011-1h4a1 1 0 011 1v7a1 1 0 01-1 1h-4a1 1 0 01-1-1v-7z" />
          </svg>
          Dashboard
        </span>
        <svg className="w-5 h-5 md:hidden text-gray-400 group-hover:text-green-600 group-hover:translate-x-1 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
        <span className="absolute left-0 bottom-0 h-0.5 w-0 md:w-full bg-gradient-to-r from-green-600 to-emerald-600 origin-bottom-right transform scale-x-0 transition-transform duration-300 group-hover:scale-x-100 group-hover:origin-bottom-left hidden md:block"></span>
      </a>
    </li>
  </ul>
</div>
        </div>
      </nav>
    </div>
  );
};
