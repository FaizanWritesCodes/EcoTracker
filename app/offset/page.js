"use client";
import { useFootprint } from "@/app/context/FootprintContext";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Forms from "@/components/Forms";
import { calculateTotalFootprint } from "@/utils/calculateTotalFootprint";

export default function Offset() {
  const { forms, updateForm, resetForms } = useFootprint();
  const [formData, setFormData] = useState({
    offsetType: "Tree Plantation",
    amount: "",
    unit: "Trees",
    frequency: "One-time",
    organization: "",
    location: forms.globalLocation || '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();

  // form field change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    console.log("🧾 forms at offset submit:", forms);
    console.log("🪴 offset formData:", formData);

    try {
      const updatedForms = { ...forms };

      // // ✅ 1. Check if all required forms are filled
      // const requiredForms = [
      //   "HomeEnergy",
      //   "Transport",
      //   "Food",
      //   "Consumption",
      //   "Waste",
      // ];
      // const missingForms = requiredForms.filter((form) => {
      //   const f = forms[form];
      //   // Check if object exists and has at least one key
      //   return !f || Object.keys(f).length === 0;
      // });

      // if (missingForms.length > 0) {
      //   alert(
      //     `⚠️ Please complete all previous forms before submitting Offset.\nMissing: ${missingForms.join(
      //       ", "
      //     )}`
      //   );
      //   setIsSubmitting(false);
      //   return; // exit submit
      // }

      const finalForms = { ...updatedForms, Offset: formData };

      // 2. Calculate total footprint
      const totalFootprint = calculateTotalFootprint(forms, formData);

      // 3. Final save to DB
      const res = await fetch("/api/footprint/final", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: "guest",
          forms: finalForms,
          totalFootprint,
        }),
      });

      const result = await res.json();

      if (result.success) {
        alert("✅ Footprint data saved successfully!");
        resetForms();
        router.push("/dashboard");
      } else {
        alert("❌ Error saving data");
      }
    } catch (err) {
      console.error("Error:", err);
      alert("Server Error");
    } finally {
      setIsSubmitting(false);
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
              🌱 Offset Contribution
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 mb-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 via-emerald-500 to-teal-500">
              Offset
            </span>{" "}
            Form
          </h1>
          <p className="text-gray-600 text-base sm:text-lg lg:text-xl max-w-2xl mx-auto leading-relaxed">
            Track your environmental offset contributions and make a positive
            impact
          </p>
        </div>

        {/* Form Card */}
        <div className="bg-white/95 backdrop-blur-lg shadow-2xl rounded-3xl p-6 sm:p-8 lg:p-12 border border-green-100">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Offset Type */}
              <div className="group">
                <label className="block text-gray-700 font-bold mb-2 text-sm sm:text-base">
                  Offset Type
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
                        d="M12 3v4m0 10v4m8-8h-4M4 12H0m16.24 7.76l-2.83-2.83M6.59 6.59L3.76 3.76m12.02 0l-2.83 2.83M6.59 17.41l-2.83 2.83"
                      />
                    </svg>
                  </div>
                  <select
                    name="offsetType"
                    value={formData.offsetType}
                    onChange={handleChange}
                    className="w-full border-2 border-gray-200 rounded-xl p-3 pl-12 pr-10 focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all duration-300 hover:border-green-300 appearance-none bg-white cursor-pointer"
                  >
                    <option>Tree Plantation</option>
                    <option>Renewable Energy Contribution</option>
                    <option>Carbon Credit Purchase</option>
                    <option>Other</option>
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

              {/* Amount */}
              <div className="group">
                <label className="block text-gray-700 font-bold mb-2 text-sm sm:text-base">
                  Amount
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
                        d="M12 8v4l3 3"
                      />
                    </svg>
                  </div>
                  <input
                    type="number"
                    name="amount"
                    value={formData.amount}
                    onChange={handleChange}
                    placeholder="e.g. 10"
                    className="w-full border-2 border-gray-200 rounded-xl p-3 pl-12 focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all duration-300 hover:border-green-300"
                    required
                  />
                </div>
              </div>

              {/* Unit */}
              <div className="group">
                <label className="block text-gray-700 font-bold mb-2 text-sm sm:text-base">
                  Unit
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
                        d="M20 13V7a2 2 0 00-2-2H6a2 2 0 00-2 2v6M5 20h14a2 2 0 002-2v-4H3v4a2 2 0 002 2z"
                      />
                    </svg>
                  </div>
                  <select
                    name="unit"
                    value={formData.unit}
                    onChange={handleChange}
                    className="w-full border-2 border-gray-200 rounded-xl p-3 pl-12 pr-10 focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all duration-300 hover:border-green-300 appearance-none bg-white cursor-pointer"
                  >
                    <option>Trees</option>
                    <option>kWh</option>
                    <option>Credits</option>
                    <option>Units</option>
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

              {/* Frequency */}
              <div className="group">
                <label className="block text-gray-700 font-bold mb-2 text-sm sm:text-base">
                  Frequency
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
                        d="M12 8v4l3 3"
                      />
                    </svg>
                  </div>
                  <select
                    name="frequency"
                    value={formData.frequency}
                    onChange={handleChange}
                    className="w-full border-2 border-gray-200 rounded-xl p-3 pl-12 pr-10 focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all duration-300 hover:border-green-300 appearance-none bg-white cursor-pointer"
                  >
                    <option>One-time</option>
                    <option>Weekly</option>
                    <option>Monthly</option>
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

              {/* Organization */}
              <div className="group">
                <label className="block text-gray-700 font-bold mb-2 text-sm sm:text-base">
                  Organization / Provider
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
                        d="M3 3h18v4H3V3zM3 9h18v12H3V9z"
                      />
                    </svg>
                  </div>
                  <input
                    type="text"
                    name="organization"
                    value={formData.organization}
                    onChange={handleChange}
                    placeholder="e.g. Green Earth NGO"
                    className="w-full border-2 border-gray-200 rounded-xl p-3 pl-12 focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all duration-300 hover:border-green-300"
                  />
                </div>
              </div>
            </div>

            {/* Location */}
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
                />
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-6">
              <button
                type="submit"
                className="group relative w-full overflow-hidden bg-gradient-to-r from-green-600 to-emerald-600 text-white font-bold px-8 py-4 rounded-full shadow-lg transition-all duration-300 hover:shadow-2xl hover:scale-105 hover:from-green-700 hover:to-emerald-700"
              >
                <span className="relative z-10 flex items-center justify-center gap-2 text-lg">
                  Save Offset Data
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
                  <div className="text-sm font-bold text-gray-900">
                    Accurate
                  </div>
                  <div className="text-xs text-gray-600">Precise tracking</div>
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
