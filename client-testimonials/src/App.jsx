import React from "react";
import TestimonialCard from "./components/TestimonialCard";

function App() {
  const testimonials = [
    {
      name: "Emily Watson",
      review: "This service was amazing! Highly recommended."
    },
    {
      name: "John Carter",
      review: "Great experience from start to finish. Will use again!"
    }
  ];

  return (
    <div className="min-h-screen flex flex-col justify-center items-center gap-6 bg-gray-50 p-6">
      <h1 className="text-2xl font-bold mb-4">What Our Clients Say</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {testimonials.map((t, index) => (
          <TestimonialCard key={index} name={t.name} review={t.review} />
        ))}
      </div>
    </div>
  );
}

export default App;
