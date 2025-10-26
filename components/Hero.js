import Link from "next/link";
import React from "react";

export const Hero = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-green-50 to-teal-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 lg:pt-32 pb-16 sm:pb-20 lg:pb-24">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-green-300/30 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-emerald-300/30 rounded-full blur-3xl"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-teal-300/20 rounded-full blur-3xl"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
            {/* Left Text */}
            <div className="text-center lg:text-left space-y-6 sm:space-y-8 order-2 lg:order-1 animate-fade-in">
              <div className="inline-block">
                <span className="text-xs sm:text-sm font-bold text-green-600 bg-green-100 px-4 py-2 rounded-full border border-green-200 shadow-sm">
                  🌱 Calculate Your Impact
                </span>
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-black leading-tight">
                <span className="text-gray-900">What is your</span>
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 via-emerald-500 to-teal-500 animate-gradient">
                  Carbon Footprint?
                </span>
              </h1>
              <p className="text-base sm:text-lg lg:text-xl text-gray-600 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                Take control of your environmental impact. Our interactive calculator helps you understand and reduce your carbon emissions in just minutes.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-2">
                <Link href="/track"><button className="cursor-pointer group relative overflow-hidden bg-gradient-to-r from-green-600 to-emerald-600 text-white font-bold px-8 py-4 rounded-full shadow-lg transition-all duration-300 hover:shadow-2xl hover:scale-105 hover:from-green-700 hover:to-emerald-700">
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    Get Started
                    <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </span>
                  <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                </button></Link>
               <Link href="/track"><button className="cursor-pointer group border-2 border-green-600 text-green-700 hover:bg-green-600 hover:text-white font-semibold px-8 py-4 rounded-full transition-all duration-300 hover:scale-105">
                  <span className="flex items-center justify-center gap-2">
                    Watch Demo
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </span>
                </button></Link>
              </div>
              
              {/* Trust Indicators */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-6 pt-4">
                <div className="flex items-center gap-2">
                  <div className="flex -space-x-2">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-r from-green-400 to-emerald-400 border-2 border-white"></div>
                    <div className="w-8 h-8 rounded-full bg-gradient-to-r from-emerald-400 to-teal-400 border-2 border-white"></div>
                    <div className="w-8 h-8 rounded-full bg-gradient-to-r from-teal-400 to-cyan-400 border-2 border-white"></div>
                  </div>
                  <span className="text-sm text-gray-600 font-medium">50K+ users trust us</span>
                </div>
                <div className="flex items-center gap-1">
                  <svg className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  <span className="text-sm text-gray-600 font-medium">4.9/5 rating</span>
                </div>
              </div>
            </div>

            {/* Right Content */}
            <div className="flex flex-col items-center gap-8 order-1 lg:order-2">
              {/* Logos with enhanced styling */}
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-green-400/20 to-emerald-400/20 blur-3xl"></div>
                <div className="relative flex items-center justify-center gap-6 sm:gap-8">
                  <div className="group bg-white p-5 sm:p-7 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-110 hover:rotate-3 border border-gray-100">
                    <img
                      src="tree.png"
                      alt="CKC Logo"
                      className="h-16 sm:h-20 lg:h-32 w-auto object-contain transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                  <div className="group bg-white p-5 sm:p-7 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-110 hover:-rotate-3 border border-gray-100">
                    <Link href="https://aecagra.edu.in/"><img
                      src="clg.png"
                      alt="College Logo"
                      className="h-16 sm:h-20 lg:h-32 w-auto object-contain transition-transform duration-500 group-hover:scale-110"
                    /></Link>
                  </div>
                </div>
              </div>
              
              {/* Enhanced Stats Grid */}
              <div className="grid grid-cols-3 gap-3 sm:gap-4 w-full max-w-md">
                <div className="group relative overflow-hidden bg-white/90 backdrop-blur p-4 sm:p-5 rounded-2xl text-center shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 border border-green-100">
                  <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 to-emerald-500/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <div className="relative">
                    <div className="text-2xl sm:text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-emerald-600">50K+</div>
                    <div className="text-xs sm:text-sm text-gray-600 font-medium mt-1">Active Users</div>
                  </div>
                </div>
                <div className="group relative overflow-hidden bg-white/90 backdrop-blur p-4 sm:p-5 rounded-2xl text-center shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 border border-emerald-100">
                  <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 to-teal-500/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <div className="relative">
                    <div className="text-2xl sm:text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-600">100K+</div>
                    <div className="text-xs sm:text-sm text-gray-600 font-medium mt-1">Calculations</div>
                  </div>
                </div>
                <div className="group relative overflow-hidden bg-white/90 backdrop-blur p-4 sm:p-5 rounded-2xl text-center shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 border border-teal-100">
                  <div className="absolute inset-0 bg-gradient-to-br from-teal-500/10 to-cyan-500/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <div className="relative">
                    <div className="text-2xl sm:text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-cyan-600">25%</div>
                    <div className="text-xs sm:text-sm text-gray-600 font-medium mt-1">Reduction</div>
                  </div>
                </div>
              </div>

              {/* Floating Action Cards */}
              <div className="hidden lg:flex flex-col gap-3 w-full max-w-sm">
                <div className="group bg-gradient-to-r from-green-500 to-emerald-500 p-4 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 cursor-pointer">
                  <div className="flex items-center gap-3 text-white">
                    <div className="bg-white/20 p-2 rounded-lg">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                    </div>
                    <div className="flex-1">
                      <div className="text-sm font-bold">Quick Calculate</div>
                      <div className="text-xs opacity-90">Get results in 2 minutes</div>
                    </div>
                    <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
                <div className="group bg-gradient-to-r from-emerald-500 to-teal-500 p-4 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 cursor-pointer">
                  <div className="flex items-center gap-3 text-white">
                    <div className="bg-white/20 p-2 rounded-lg">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                      </svg>
                    </div>
                    <div className="flex-1">
                      <div className="text-sm font-bold">Track Progress</div>
                      <div className="text-xs opacity-90">Monitor your improvements</div>
                    </div>
                    <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="relative py-16 sm:py-20 lg:py-28 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
            {/* Left Image */}
            <div className="relative group">
              <div className="absolute -inset-4 bg-gradient-to-r from-green-400 to-emerald-400 rounded-3xl opacity-20 group-hover:opacity-30 blur-xl transition-opacity"></div>
              <img
                src="eco.png"
                alt="Eco"
                className="relative w-full h-auto rounded-2xl shadow-2xl object-cover transform group-hover:scale-105 transition-transform duration-500"
              />
            </div>

            {/* Right Text */}
            <div className="space-y-6">
              <div className="inline-block">
                <span className="text-sm font-semibold text-green-600 bg-green-100 px-4 py-2 rounded-full">About Us</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
                Understanding Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-emerald-600">Carbon Footprint</span>
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p className="text-base sm:text-lg">
                  A carbon footprint measures the total greenhouse gas emissions, primarily carbon dioxide and methane, associated with a nation's or individual's activities. In India, emissions are rising due to industrialization, urbanization, and energy use.
                </p>
                <p className="text-base sm:text-lg">
                  The energy sector, particularly coal, is a major contributor. India is taking steps to invest in renewable energy, enforce policies for sustainability, and increase public awareness. Managing carbon footprints is key for climate action and sustainable development.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4 pt-4">
                <div className="p-4 bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl border border-green-100">
                  <div className="text-3xl font-bold text-green-600">40%</div>
                  <div className="text-sm text-gray-600 mt-1">Energy Sector</div>
                </div>
                <div className="p-4 bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl border border-green-100">
                  <div className="text-3xl font-bold text-emerald-600">30%</div>
                  <div className="text-sm text-gray-600 mt-1">Transport</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Options Section */}
      <section className="py-16 sm:py-20 lg:py-28 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 to-green-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 lg:mb-16">
            <span className="text-sm font-semibold text-green-600 bg-green-100 px-4 py-2 rounded-full">Get Started</span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mt-6 mb-4">
              Calculate Your Impact
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Choose how you'd like to measure your carbon footprint
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {/* Calculate by Form */}
            <div className="group relative bg-white rounded-3xl shadow-lg hover:shadow-2xl p-8 sm:p-10 flex flex-col items-center text-center transition-all duration-500 hover:-translate-y-2 border-2 border-transparent hover:border-green-200">
              <div className="absolute inset-0 bg-gradient-to-br from-green-50 to-emerald-50 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
              
              <div className="relative z-10 space-y-6 w-full">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-green-100 to-emerald-100 rounded-2xl group-hover:scale-110 transition-transform">
                  <svg
                    className="w-10 h-10 text-green-600"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 512 512"
                    fill="currentColor"
                  >
                    <path d="M410.3 231l11.3-11.3-33.9-33.9-62.1-62.1L291.7 89.8l-11.3 11.3-22.6 22.6L58.6 322.9c-10.4 10.4-18 23.3-22.2 37.4L1 480.7c-2.5 8.4-.2 17.5 6.1 23.7s15.3 8.5 23.7 6.1l120.3-35.4c14.1-4.2 27-11.8 37.4-22.2L387.7 253.7 410.3 231zM160 399.4l-9.1 22.7c-4 3.1-8.5 5.4-13.3 6.9L59.4 452l23-78.1c1.4-4.9 3.8-9.4 6.9-13.3l22.7-9.1v32c0 8.8 7.2 16 16 16h32zM362.7 18.7L348.3 33.2 325.7 55.8 314.3 67.1l33.9 33.9 62.1 62.1 33.9 33.9 11.3-11.3 22.6-22.6 14.5-14.5c25-25 25-65.5 0-90.5L453.3 18.7c-25-25-65.5-25-90.5 0zm-47.4 168l-144 144c-6.2 6.2-16.4 6.2-22.6 0s-6.2-16.4 0-22.6l144-144c6.2-6.2 16.4-6.2 22.6 0s6.2 16.4 0 22.6z"></path>
                  </svg>
                </div>
                
                <h3 className="text-2xl font-bold text-gray-900">Fill Out a Form</h3>
                <p className="text-gray-600">Quick and easy form to calculate your carbon footprint in minutes</p>
                
                <Link href="/track"><button className="cursor-pointer w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-bold px-8 py-4 rounded-full shadow-md transition-all duration-300 hover:shadow-lg group-hover:scale-105">
                  Get Started
                </button></Link>
              </div>
            </div>

            {/* Placeholder for future options */}
            <div className="group relative bg-white/50 backdrop-blur rounded-3xl shadow-lg p-8 sm:p-10 flex flex-col items-center text-center border-2 border-dashed border-gray-300 opacity-60">
              <div className="space-y-6 w-full">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-gray-100 rounded-2xl">
                  <span className="text-3xl">📊</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-500">Coming Soon</h3>
                <p className="text-gray-400">More calculation methods on the way</p>
              </div>
            </div>

            <div className="group relative bg-white/50 backdrop-blur rounded-3xl shadow-lg p-8 sm:p-10 flex flex-col items-center text-center border-2 border-dashed border-gray-300 opacity-60">
              <div className="space-y-6 w-full">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-gray-100 rounded-2xl">
                  <span className="text-3xl">🌍</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-500">Coming Soon</h3>
                <p className="text-gray-400">Advanced analytics and tracking</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      
    </div>
  );
};