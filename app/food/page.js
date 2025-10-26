"use client";
  import React, { useState } from "react";
  import Forms from "@/components/Forms";
  import { useRouter } from "next/navigation";
  import { useFootprint } from "../context/FootprintContext";

  export default function Food() {
    const router = useRouter();
    const { forms, updateForm } = useFootprint();
    const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    dietType: "Mixed",
    meatFrequency: "",
    dairy: "Yes",
    foodWaste: "",
    packagedFood: "",
    localFood: "Sometimes",
    beverages: "",
    location: forms.globalLocation || '', 
  });
  
    const handleChange = (e) => {
      setFormData({ ...formData, [e.target.name]: e.target.value });
    };
  
    const handleSubmit = async (e) => {
      e.preventDefault();
      updateForm("Food", formData);

      const res = await fetch("/api/footprint/save", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: "guest",
          formName: "Food",
          formData,
        }),
      });
  
      const result = await res.json();
      if (result.success) {
        console.log("Saved:", result);
        router.push("/consumption"); // next form page redirect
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
              🥗 Food Consumption
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 mb-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 via-emerald-500 to-teal-500">
              Food & Diet
            </span>{" "}
            Tracker
          </h1>
          <p className="text-gray-600 text-base sm:text-lg lg:text-xl max-w-2xl mx-auto leading-relaxed">
            Record your dietary habits and measure your carbon footprint based on your food choices.
          </p>
        </div>

        {/* Form Card */}
        <div className="bg-white/95 backdrop-blur-lg shadow-2xl rounded-3xl p-6 sm:p-8 lg:p-12 border border-green-100">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Diet Type */}
              <div className="group">
                <label className="block text-gray-700 font-bold mb-2 text-sm sm:text-base">
                  Type of diet
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6l4 2" />
                    </svg>
                  </div>
                  <select
                    name="dietType"
                    value={formData.dietType}
                    onChange={handleChange}
                    className="w-full border-2 border-gray-200 rounded-xl p-3 pl-12 pr-10 focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none hover:border-green-300 transition-all duration-300 appearance-none bg-white cursor-pointer"
                  >
                    <option>Vegetarian</option>
                    <option>Vegan</option>
                    <option>Mixed</option>
                    <option>Non-Vegetarian</option>
                  </select>
                  <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                    <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Meat Frequency */}
              <div className="group">
                <label className="block text-gray-700 font-bold mb-2 text-sm sm:text-base">
                  How often do you eat meat? <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="meatFrequency"
                  value={formData.meatFrequency}
                  onChange={handleChange}
                  placeholder="e.g. 3 times per week"
                  className="w-full border-2 border-gray-200 rounded-xl p-3 focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none hover:border-green-300 transition-all duration-300"
                  required
                />
              </div>

              {/* Dairy Consumption */}
              <div className="group">
                <label className="block text-gray-700 font-bold mb-2 text-sm sm:text-base">
                  Do you consume dairy products?
                </label>
                <div className="relative">
                  <select
                    name="dairy"
                    value={formData.dairy}
                    onChange={handleChange}
                    className="w-full border-2 border-gray-200 rounded-xl p-3 pl-4 pr-10 focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none hover:border-green-300 appearance-none bg-white cursor-pointer"
                  >
                    <option>Yes</option>
                    <option>No</option>
                    <option>Occasionally</option>
                  </select>
                  <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                    <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Food Waste */}
              <div className="group">
                <label className="block text-gray-700 font-bold mb-2 text-sm sm:text-base">
                  Average food waste per week (kg)
                </label>
                <input
                  type="number"
                  name="foodWaste"
                  value={formData.foodWaste}
                  onChange={handleChange}
                  placeholder="e.g. 1.5"
                  className="w-full border-2 border-gray-200 rounded-xl p-3 focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none hover:border-green-300 transition-all duration-300"
                />
              </div>

              {/* Packaged Food */}
              <div className="group">
                <label className="block text-gray-700 font-bold mb-2 text-sm sm:text-base">
                  How often do you eat packaged/processed food?
                </label>
                <input
                  type="text"
                  name="packagedFood"
                  value={formData.packagedFood}
                  onChange={handleChange}
                  placeholder="e.g. 2 times per week"
                  className="w-full border-2 border-gray-200 rounded-xl p-3 focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none hover:border-green-300 transition-all duration-300"
                />
              </div>

              {/* Local Food Preference */}
              <div className="group">
                <label className="block text-gray-700 font-bold mb-2 text-sm sm:text-base">
                  Do you prefer locally grown food?
                </label>
                <div className="relative">
                  <select
                    name="localFood"
                    value={formData.localFood}
                    onChange={handleChange}
                    className="w-full border-2 border-gray-200 rounded-xl p-3 pl-4 pr-10 focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none hover:border-green-300 appearance-none bg-white cursor-pointer"
                  >
                    <option>Always</option>
                    <option>Sometimes</option>
                    <option>Rarely</option>
                    <option>Never</option>
                  </select>
                  <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                    <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Beverages */}
              <div className="group">
                <label className="block text-gray-700 font-bold mb-2 text-sm sm:text-base">
                  Average beverage intake (cups/day)
                </label>
                <input
                  type="number"
                  name="beverages"
                  value={formData.beverages}
                  onChange={handleChange}
                  placeholder="e.g. 3"
                  className="w-full border-2 border-gray-200 rounded-xl p-3 focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none hover:border-green-300 transition-all duration-300"
                />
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
                placeholder="e.g. Pune, India"
                className="w-full border-2 border-gray-200 rounded-xl p-3 focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none hover:border-green-300 transition-all duration-300"
              />
            </div>

            {/* Submit */}
            <div className="pt-6">
              <button
                type="submit"
                className="group relative w-full overflow-hidden bg-gradient-to-r from-green-600 to-emerald-600 text-white font-bold px-8 py-4 rounded-full shadow-lg transition-all duration-300 hover:shadow-2xl hover:scale-105 hover:from-green-700 hover:to-emerald-700"
              >
                <span className="relative z-10 flex items-center justify-center gap-2 text-lg">
                  Save Food Data
                  <svg
                    className="w-5 h-5 group-hover:translate-x-1 transition-transform"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </span>
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
