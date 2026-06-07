"use client";
import { useState, useEffect } from "react";

export default function Banner() {
  const headlines = [
    "Upgrade Your Skills Today 🚀",
    "Learn from Industry Experts 🎓",
    "Master Tech with Zero Boilerplate 💻",
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % headlines.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-20 px-6 bg-gradient-to-b from-orange-100/40 via-orange-50/10 to-transparent">
      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-16">
        {/* Left Side: Content with strict consistent spacing */}
        <div className="flex-1 text-center lg:text-left flex flex-col items-center lg:items-start space-y-6 md:space-y-8">
          {/* Tag */}
          <span className="inline-flex items-center gap-1.5 bg-orange-100 text-orange-700 text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full shadow-sm">
            <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse"></span>
            Welcome to the Future of Learning
          </span>

          {/* Animated Headline - Dynamic height wrapper removed to completely fix the text overlapping issue */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-gray-950 tracking-tight leading-tight transition-all duration-500">
            {headlines[currentIndex]}
          </h1>

          {/* Paragraph (Will always maintain perfect distance from the headline above) */}
          <p className="text-gray-600 text-base md:text-lg max-w-xl leading-relaxed">
            Expand your knowledge with our industry-standard frontend
            development courses. Learn React 19, Next.js, and Tailwind CSS
            through production-ready clean architecture.
          </p>

          {/* Buttons (Will always maintain perfect distance from the paragraph above) */}
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto pt-2">
            <button className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-8 py-4 rounded-xl transition-all transform active:scale-95 shadow-md hover:shadow-xl">
              Get Started Free
            </button>
            <button className="bg-white hover:bg-orange-50/50 text-gray-700 font-semibold px-8 py-4 rounded-xl transition-all border border-gray-200 shadow-sm">
              View All Courses
            </button>
          </div>
        </div>

        {/* Right Side: Premium Laptop Image */}
        <div className="flex-1 w-full max-w-lg lg:max-w-none flex justify-center">
          <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl border border-orange-100 bg-white p-2 transform hover:scale-[1.01] transition-transform duration-300">
            <img
              src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80"
              alt="Premium Coding Laptop Workspace"
              className="w-full h-full object-cover rounded-xl"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
