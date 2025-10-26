"use client";
import { useEffect, useState } from "react";

export default function Dashboard() {
  const [footprints, setFootprints] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch("/api/footprint/get");
        const json = await res.json();
        if (json.success) setFootprints(json.data);
      } catch (err) {
        console.error("Error fetching history:", err);
      }
    };
    fetchData();
  }, []);

  const renderFormData = (category, data, icon) => {
    if (!data || Object.keys(data).length === 0) return null;
    
    return (
      <div className="mb-3 last:mb-0">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-lg">{icon}</span>
          <h3 className="font-semibold text-green-700">{category}</h3>
        </div>
        <div className="pl-7 space-y-1">
          {Object.entries(data).map(([key, value]) => (
            <div key={key} className="text-sm text-gray-600 break-words">
              <span className="font-medium capitalize">
                {key.replace(/([A-Z])/g, ' $1').trim()}:
              </span>{' '}
              <span className="text-gray-700">
                {typeof value === 'object' ? JSON.stringify(value) : String(value)}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <main className="min-h-screen bg-gray-100 p-4 sm:p-8 mt-10">
      <h1 className="text-2xl sm:text-3xl font-bold text-center text-green-700 mb-8">
        🌿 Your Carbon Footprint Records
      </h1>
      {footprints.length === 0 ? (
        <p className="text-center text-gray-500">No data found yet.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {footprints.map((fp) => (
            <div
              key={fp._id}
              className="bg-white border border-green-200 rounded-2xl p-5 shadow-md hover:shadow-xl transition flex flex-col"
            >
              <div className="mb-4">
                <h2 className="text-xl font-semibold text-green-700 mb-2">
                  🌍 Carbon Footprint Summary
                </h2>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-gray-700 font-medium">Total Emission:</span>
                  <span className="text-lg font-bold text-green-600">
                    {fp.totalFootprint ? fp.totalFootprint.toFixed(2) : 0} kg CO₂e
                  </span>
                </div>
                <p className="text-gray-500 text-xs">
                  {new Date(fp.createdAt).toLocaleString()}
                </p>
              </div>

              <div className="border-t border-gray-200 pt-4 overflow-y-auto max-h-96">
                {renderFormData('Home Energy', fp.forms?.HomeEnergy, '🏠')}
                {renderFormData('Transport', fp.forms?.Transport, '🚗')}
                {renderFormData('Food', fp.forms?.Food, '🍔')}
                {renderFormData('Consumption', fp.forms?.Consumption, '🛍️')}
                {renderFormData('Waste', fp.forms?.Waste, '♻️')}
                {renderFormData('Offset', fp.forms?.Offset, '🌳')}
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
