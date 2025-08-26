// src/components/TestimonialCard.jsx
import React from "react";

const TestimonialCard = ({ name, review }) => {
  return (
    <div className="max-w-sm bg-white shadow-lg rounded-2xl p-6 border border-gray-200">
      <p className="text-gray-700 italic mb-4">"{review}"</p>
      <h3 className="text-lg font-semibold text-gray-900">- {name}</h3>
    </div>
  );
};

export default TestimonialCard;
