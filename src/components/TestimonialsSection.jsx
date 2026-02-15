import { useState } from "react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
  {
    name: "Olivia Martinez",
    title: "CEO, Inkyy.com",
    rating: 5,
    text: "This template completely transformed the way we present our product. The design is modern, clean, and incredibly easy to customize. Our launch felt polished and professional.",
  },
  {
    name: "Daniel Roberts",
    title: "Product Lead, TechCo",
    rating: 5,
    text: "We were able to ship our landing page in days instead of weeks. The components are thoughtfully structured and perfectly aligned with modern UI standards.",
  },
  {
    name: "Sophia Chen",
    title: "Founder, StartupXYZ",
    rating: 5,
    text: "The attention to detail is outstanding. Every section feels intentional, and the overall user experience is seamless. Highly recommended for startups.",
  },
];

export default function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () =>
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);

  const prev = () =>
    setCurrentIndex((prev) =>
      prev === 0 ? testimonials.length - 1 : prev - 1
    );

  const current = testimonials[currentIndex];

  return (
    <section className="py-20 lg:py-24 bg-[#18181C]">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">

        <h2 className="text-white font-bold text-[40px] text-center mb-14">
          Testimonials
        </h2>

        <div className="flex items-center justify-center gap-8">

          {/* Left Arrow */}
          <button
            onClick={prev}
            className="hidden lg:flex items-center justify-center w-12 h-12 rounded-full border border-[#2A2D38] bg-[#1B1E27] text-white hover:border-[#8054FF] transition-all"
          >
            <ChevronLeft size={22} />
          </button>

          {/* Card */}
          <div className="w-full max-w-[700px] bg-[#1B1E27] border border-[#2A2D38] rounded-2xl p-10">

            {/* ⭐ Stars (TOP LEFT FIXED) */}
            <div className="flex gap-1 mb-6">
              {Array.from({ length: current.rating }).map((_, i) => (
                <Star
                  key={i}
                  size={20}
                  className="text-[#FFC46C] fill-[#FFC46C]"
                />
              ))}
            </div>

            {/* Text */}
            <p className="text-[#E4E4E7] text-[18px] leading-[1.8] mb-8">
              “{current.text}”
            </p>

            {/* User */}
            <div className="flex items-center gap-4">
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold"
                style={{
                  background:
                    "linear-gradient(92.51deg, #FF9898 0.48%, #8054FF 100%)",
                }}
              >
                {current.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </div>

              <div>
                <p className="text-white font-semibold">
                  {current.name}
                </p>
                <p className="text-[#A1A1AA] text-[14px]">
                  {current.title}
                </p>
              </div>
            </div>

          </div>

          {/* Right Arrow */}
          <button
            onClick={next}
            className="hidden lg:flex items-center justify-center w-12 h-12 rounded-full border border-[#2A2D38] bg-[#1B1E27] text-white hover:border-[#8054FF] transition-all"
          >
            <ChevronRight size={22} />
          </button>

        </div>
      </div>
    </section>
  );
}
