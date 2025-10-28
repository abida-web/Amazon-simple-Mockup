"use client";

import { useState } from "react";
import { FaTimes } from "react-icons/fa";

const SizeChart = () => {
  const [open, setOpen] = useState(false);

  // Sample size chart data
  const sizeData = [
    { size: "S", chest: "34-36", waist: "28-30", hip: "36-38" },
    { size: "M", chest: "38-40", waist: "32-34", hip: "40-42" },
    { size: "L", chest: "42-44", waist: "36-38", hip: "44-46" },
    { size: "XL", chest: "46-48", waist: "40-42", hip: "48-50" },
  ];

  return (
    <div>
      <button
        className="text-yellow-400 hover:text-yellow-600 underline text-sm font-medium"
        onClick={() => setOpen(true)}
      >
        Size Chart
      </button>

      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-lg p-6 w-full max-w-2xl relative max-h-[90vh] overflow-y-auto"
          >
            {/* Close Button */}
            <button
              onClick={() => setOpen(false)}
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 transition-colors"
            >
              <FaTimes size={20} />
            </button>

            {/* Title */}
            <h2 className="text-2xl font-bold mb-6 text-gray-800">
              Size Chart
            </h2>

            {/* Size Chart Table */}
            <div className="overflow-x-auto">
              <table className="w-full border-collapse border border-gray-300">
                <thead>
                  <tr className="bg-gray-100">
                    <th className="border border-gray-300 px-4 py-3 font-semibold text-left">
                      Size
                    </th>
                    <th className="border border-gray-300 px-4 py-3 font-semibold text-left">
                      Chest (inches)
                    </th>
                    <th className="border border-gray-300 px-4 py-3 font-semibold text-left">
                      Waist (inches)
                    </th>
                    <th className="border border-gray-300 px-4 py-3 font-semibold text-left">
                      Hip (inches)
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {sizeData.map((row, index) => (
                    <tr
                      key={row.size}
                      className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}
                    >
                      <td className="border border-gray-300 px-4 py-3 font-medium">
                        {row.size}
                      </td>
                      <td className="border border-gray-300 px-4 py-3">
                        {row.chest}
                      </td>
                      <td className="border border-gray-300 px-4 py-3">
                        {row.waist}
                      </td>
                      <td className="border border-gray-300 px-4 py-3">
                        {row.hip}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Additional Info */}
            <div className="mt-6 text-sm text-gray-600">
              <p className="mb-2">How to measure:</p>
              <ul className="list-disc list-inside space-y-1">
                <li>
                  <strong>Chest:</strong> Measure around the fullest part of
                  your chest
                </li>
                <li>
                  <strong>Waist:</strong> Measure around your natural waistline
                </li>
                <li>
                  <strong>Hip:</strong> Measure around the fullest part of your
                  hips
                </li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SizeChart;
