"use client";
import Forms from "@/components/Forms";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useFootprint } from "../context/FootprintContext";

export default function HomeEnergy() {
  const router = useRouter();
  const { forms, updateForm } = useFootprint();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    people: "",
    electricity: "",
    houseType: "Apartment",
    cookingFuel: "Electricity",
    waterHeater: "Electric",
    renewable: "No",
    location: forms.globalLocation || '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    updateForm("HomeEnergy", formData);

    const res = await fetch("/api/footprint/save", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        userId: "guest",
        formName: "HomeEnergy",
        formData,

      }),
    });
    console.log(res.json);
    const result = await res.json();
    if (result.success) {
      console.log("Saved:", result);
      router.push("/transport"); // next form page redirect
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
              🏡 Energy Tracking
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 mb-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 via-emerald-500 to-teal-500">
              Home Energy
            </span>{" "}
            Tracker
          </h1>
          <p className="text-gray-600 text-base sm:text-lg lg:text-xl max-w-2xl mx-auto leading-relaxed">
            Track your household energy usage and discover ways to reduce your
            carbon footprint
          </p>
        </div>

        {/* Form Card */}
        <div className="bg-white/95 backdrop-blur-lg shadow-2xl rounded-3xl p-6 sm:p-8 lg:p-12 border border-green-100">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Grid Layout for Form Fields */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Number of People */}
              <div className="group">
                <label className="block text-gray-700 font-bold mb-2 text-sm sm:text-base">
                  Number of people in household
                  <span className="text-red-500 ml-1">*</span>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <svg
                      className="w-5 h-5 text-green-600"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                      />
                    </svg>
                  </div>
                  <input
                    type="number"
                    name="people"
                    value={formData.people}
                    onChange={handleChange}
                    placeholder="e.g. 4"
                    min="1"
                    className="w-full border-2 border-gray-200 rounded-xl p-3 pl-12 focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all duration-300 hover:border-green-300"
                    required
                    disabled={isSubmitting}
                  />
                </div>
              </div>

              {/* Electricity Usage */}
              <div className="group">
                <label className="block text-gray-700 font-bold mb-2 text-sm sm:text-base">
                  Electricity usage (kWh/month)
                  <span className="text-red-500 ml-1">*</span>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <svg
                      className="w-5 h-5 text-green-600"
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
                  <input
                    type="number"
                    name="electricity"
                    value={formData.electricity}
                    onChange={handleChange}
                    placeholder="e.g. 250"
                    min="0"
                    step="0.01"
                    className="w-full border-2 border-gray-200 rounded-xl p-3 pl-12 focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all duration-300 hover:border-green-300"
                    required
                    disabled={isSubmitting}
                  />
                </div>
              </div>

              {/* House Type */}
              <div className="group">
                <label className="block text-gray-700 font-bold mb-2 text-sm sm:text-base">
                  Type of house
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <svg
                      className="w-5 h-5 text-green-600"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                      />
                    </svg>
                  </div>
                  <select
                    name="houseType"
                    value={formData.houseType}
                    onChange={handleChange}
                    className="w-full border-2 border-gray-200 rounded-xl p-3 pl-12 pr-10 focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all duration-300 hover:border-green-300 appearance-none bg-white cursor-pointer"
                    disabled={isSubmitting}
                  >
                    <option>Apartment</option>
                    <option>Independent House</option>
                    <option>Shared Flat</option>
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

              {/* Cooking Fuel */}
              <div className="group">
                <label className="block text-gray-700 font-bold mb-2 text-sm sm:text-base">
                  Cooking fuel type
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <svg
                      className="w-5 h-5 text-green-600"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z"
                      />
                    </svg>
                  </div>
                  <select
                    name="cookingFuel"
                    value={formData.cookingFuel}
                    onChange={handleChange}
                    className="w-full border-2 border-gray-200 rounded-xl p-3 pl-12 pr-10 focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all duration-300 hover:border-green-300 appearance-none bg-white cursor-pointer"
                    disabled={isSubmitting}
                  >
                    <option>Electricity</option>
                    <option>LPG</option>
                    <option>PNG</option>
                    <option>Wood</option>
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

              {/* Water Heater */}
              <div className="group">
                <label className="block text-gray-700 font-bold mb-2 text-sm sm:text-base">
                  Water heater type
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <svg
                      className="w-5 h-5 text-green-600"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"
                      />
                    </svg>
                  </div>
                  <select
                    name="waterHeater"
                    value={formData.waterHeater}
                    onChange={handleChange}
                    className="w-full border-2 border-gray-200 rounded-xl p-3 pl-12 pr-10 focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all duration-300 hover:border-green-300 appearance-none bg-white cursor-pointer"
                    disabled={isSubmitting}
                  >
                    <option>Electric</option>
                    <option>Gas</option>
                    <option>Solar</option>
                    <option>None</option>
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

              {/* Renewable Energy */}
              <div className="group">
                <label className="block text-gray-700 font-bold mb-2 text-sm sm:text-base">
                  Do you use renewable energy?
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <svg
                      className="w-5 h-5 text-green-600"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
                      />
                    </svg>
                  </div>
                  <select
                    name="renewable"
                    value={formData.renewable}
                    onChange={handleChange}
                    className="w-full border-2 border-gray-200 rounded-xl p-3 pl-12 pr-10 focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all duration-300 hover:border-green-300 appearance-none bg-white cursor-pointer"
                    disabled={isSubmitting}
                  >
                    <option>Yes</option>
                    <option>No</option>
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
            </div>

            {/* Location - Full Width */}
            <div className="group">
              <label className="block text-gray-700 font-bold mb-2 text-sm sm:text-base">
                Your City / Location
                <span className="text-red-500 ml-1">*</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <svg
                    className="w-5 h-5 text-green-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                </div>
                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  placeholder="e.g. New Delhi, India"
                  className="w-full border-2 border-gray-200 rounded-xl p-3 pl-12 focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all duration-300 hover:border-green-300"
                  required
                  disabled={isSubmitting}
                />
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-6">
              <button
                type="submit"
                disabled={isSubmitting}
                className={`group relative w-full overflow-hidden bg-gradient-to-r from-green-600 to-emerald-600 text-white font-bold px-8 py-4 rounded-full shadow-lg transition-all duration-300 ${
                  isSubmitting
                    ? "opacity-70 cursor-not-allowed"
                    : "hover:shadow-2xl hover:scale-105 hover:from-green-700 hover:to-emerald-700"
                }`}
              >
                <span className="relative z-10 flex items-center justify-center gap-2 text-lg">
                  {isSubmitting ? (
                    <>
                      <svg
                        className="animate-spin h-5 w-5"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        ></circle>
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        ></path>
                      </svg>
                      Saving...
                    </>
                  ) : (
                    <>
                      Save Energy Data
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
                    </>
                  )}
                </span>
                {!isSubmitting && (
                  <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                )}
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
                <div className="text-sm font-bold text-gray-900">Secure</div>
                <div className="text-xs text-gray-600">Data protected</div>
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
                <div className="text-sm font-bold text-gray-900">Fast</div>
                <div className="text-xs text-gray-600">Instant results</div>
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
                <div className="text-xs text-gray-600">Precise tracking</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
