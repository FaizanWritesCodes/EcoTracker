"use client";
import React, { useState } from "react";
import Forms from "@/components/Forms";
import { useRouter } from "next/navigation";
import { useFootprint } from "../context/FootprintContext";

export default function Transport() {
  const router = useRouter();
  const { forms, updateForm} = useFootprint();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    transportMode: "Car",
    fuelType: "Petrol",
    distance: "",
    frequency: "",
    vehicleEfficiency: "",
    publicTransport: "No",
    carpooling: "No",
    location: forms.globalLocation || '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
        updateForm("Transport", formData);


    const res = await fetch("/api/footprint/save", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        userId: "guest",
        formName: "Transport",
        formData,
      }),
    });

    const result = await res.json();
    if (result.success) {
      console.log("Saved:", result);
      router.push("/food"); // next form page redirect
    } else {
      alert("Error saving form");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-green-50 to-teal-50 py-12 px-4 sm:px-6 lg:px-8">
      <Forms />
      <div className="max-w-5xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-8 sm:mb-12">
          <div className="inline-block mb-4">
            <span className="text-xs sm:text-sm font-bold text-green-600 bg-green-100 px-4 py-2 rounded-full border border-green-200 shadow-sm">
              🚗 Transport Tracking
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 mb-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 via-emerald-500 to-teal-500">
              Transport
            </span>{" "}
            Tracker
          </h1>
          <p className="text-gray-600 text-base sm:text-lg lg:text-xl max-w-2xl mx-auto leading-relaxed">
            Track your travel habits and estimate emissions from daily transport
            usage.
          </p>
        </div>

        {/* Form Card */}
        <div className="bg-white/95 backdrop-blur-lg shadow-2xl rounded-3xl p-6 sm:p-8 lg:p-12 border border-green-100">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Transport Mode */}
              <div className="group">
                <label className="block text-gray-700 font-bold mb-2 text-sm sm:text-base">
                  Mode of transport
                  <span className="text-red-500 ml-1">*</span>
                </label>
                <div className="relative">
                  <select
                    name="transportMode"
                    value={formData.transportMode}
                    onChange={handleChange}
                    className="w-full border-2 border-gray-200 rounded-xl p-3 pl-4 pr-10 focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all hover:border-green-300 appearance-none bg-white cursor-pointer"
                  >
                    <option>Car</option>
                    <option>Motorbike</option>
                    <option>Bicycle</option>
                    <option>Bus</option>
                    <option>Train</option>
                    <option>Walking</option>
                  </select>
                  <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                    <svg
                      className="w-4 h-4 text-gray-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Fuel Type */}
              <div className="group">
                <label className="block text-gray-700 font-bold mb-2 text-sm sm:text-base">
                  Fuel type
                </label>
                <select
                  name="fuelType"
                  value={formData.fuelType}
                  onChange={handleChange}
                  className="w-full border-2 border-gray-200 rounded-xl p-3 pl-4 pr-10 focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all hover:border-green-300 appearance-none bg-white cursor-pointer"
                >
                  <option>Petrol</option>
                  <option>Diesel</option>
                  <option>CNG</option>
                  <option>Electric</option>
                  <option>Hybrid</option>
                </select>
              </div>

              {/* Distance per Day */}
              <div className="group">
                <label className="block text-gray-700 font-bold mb-2 text-sm sm:text-base">
                  Average distance per day (km)
                </label>
                <input
                  type="number"
                  name="distance"
                  value={formData.distance}
                  onChange={handleChange}
                  placeholder="e.g. 25"
                  className="w-full border-2 border-gray-200 rounded-xl p-3 pl-4 focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all hover:border-green-300"
                  required
                />
              </div>

              {/* Weekly Frequency */}
              <div className="group">
                <label className="block text-gray-700 font-bold mb-2 text-sm sm:text-base">
                  How many days per week?
                </label>
                <input
                  type="number"
                  name="frequency"
                  value={formData.frequency}
                  onChange={handleChange}
                  placeholder="e.g. 5"
                  className="w-full border-2 border-gray-200 rounded-xl p-3 pl-4 focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all hover:border-green-300"
                  required
                />
              </div>

              {/* Vehicle Efficiency */}
              <div className="group">
                <label className="block text-gray-700 font-bold mb-2 text-sm sm:text-base">
                  Vehicle mileage (km/l or km/kWh)
                </label>
                <input
                  type="number"
                  name="vehicleEfficiency"
                  value={formData.vehicleEfficiency}
                  onChange={handleChange}
                  placeholder="e.g. 18"
                  className="w-full border-2 border-gray-200 rounded-xl p-3 pl-4 focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all hover:border-green-300"
                  required
                />
              </div>

              {/* Public Transport */}
              <div className="group">
                <label className="block text-gray-700 font-bold mb-2 text-sm sm:text-base">
                  Do you use public transport?
                </label>
                <select
                  name="publicTransport"
                  value={formData.publicTransport}
                  onChange={handleChange}
                  className="w-full border-2 border-gray-200 rounded-xl p-3 pl-4 pr-10 focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all hover:border-green-300 appearance-none bg-white cursor-pointer"
                >
                  <option>Yes</option>
                  <option>No</option>
                  <option>Sometimes</option>
                </select>
              </div>

              {/* Carpooling */}
              <div className="group">
                <label className="block text-gray-700 font-bold mb-2 text-sm sm:text-base">
                  Do you carpool or share rides?
                </label>
                <select
                  name="carpooling"
                  value={formData.carpooling}
                  onChange={handleChange}
                  className="w-full border-2 border-gray-200 rounded-xl p-3 pl-4 pr-10 focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all hover:border-green-300 appearance-none bg-white cursor-pointer"
                >
                  <option>No</option>
                  <option>Yes</option>
                  <option>Occasionally</option>
                </select>
              </div>
            </div>

            {/* Location */}
            <div className="group">
              <label className="block text-gray-700 font-bold mb-2 text-sm sm:text-base">
                Your City / Location
              </label>
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                placeholder="e.g. Mumbai, India"
                className="w-full border-2 border-gray-200 rounded-xl p-3 pl-4 focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all hover:border-green-300"
                required
              />
            </div>

            {/* Submit Button */}
            <div className="pt-6">
              <button
                type="submit"
                className="group relative w-full overflow-hidden bg-gradient-to-r from-green-600 to-emerald-600 text-white font-bold px-8 py-4 rounded-full shadow-lg transition-all duration-300 hover:shadow-2xl hover:scale-105 hover:from-green-700 hover:to-emerald-700"
              >
                <span className="relative z-10 flex items-center justify-center gap-2 text-lg">
                  Save Transport Data
                  <svg
                    className="w-5 h-5 group-hover:translate-x-1 transition-transform"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </span>
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
              </button>
            </div>
          </form>

          {/* Info Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8 pt-8 border-t border-gray-200">
            <div className="flex items-center gap-3 p-4 bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl">
              <div className="bg-white p-2 rounded-lg">
                <svg
                  className="w-6 h-6 text-green-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <div>
                <div className="text-sm font-bold text-gray-900">Eco</div>
                <div className="text-xs text-gray-600">Drive responsibly</div>
              </div>
            </div>
            <div className="flex items-center gap-3 p-4 bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl">
              <div className="bg-white p-2 rounded-lg">
                <svg
                  className="w-6 h-6 text-green-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              </div>
              <div>
                <div className="text-sm font-bold text-gray-900">Efficient</div>
                <div className="text-xs text-gray-600">Optimized tracking</div>
              </div>
            </div>
            <div className="flex items-center gap-3 p-4 bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl">
              <div className="bg-white p-2 rounded-lg">
                <svg
                  className="w-6 h-6 text-green-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                  />
                </svg>
              </div>
              <div>
                <div className="text-sm font-bold text-gray-900">Accurate</div>
                <div className="text-xs text-gray-600">Precise analysis</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
