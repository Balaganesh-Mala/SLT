import { useState, useEffect } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import image1 from "../../assets/images/hero1.png";
import image2 from "../../assets/images/hero2.png";
import image3 from "../../assets/images/hero3.png";

import heroCard1 from "../../assets/images/heroCard1.png";
import heroCard2 from "../../assets/images/heroCard2.png";
import heroCard3 from "../../assets/images/heroCard3.png";
import heroCard4 from "../../assets/images/heroCard4.png";
import heroCard5 from "../../assets/images/heroCard5.png";

export default function Hero() {
  const slides = [
    {
      id: 1,
      title: "Swift Logistics for Modern Businesses",
      subtitle:
        "Fast, reliable and powerful transport solutions for every industry.",
      button: "Discover Services",
      image: image1,
    },
    {
      id: 2,
      title: "Heavy Equipment Rental Made Easy",
      subtitle: "Top-quality machines with expert support when you need them.",
      button: "Rent Now",
      image: image2,
    },
    {
      id: 3,
      title: "Move Smarter with SLT Transport",
      subtitle: "Smart mobility, safe delivery and world-class operations.",
      button: "Get Started",
      image: image3,
    },
  ];

  const [current, setCurrent] = useState(0);

  // Auto slide every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 5000);

    return () => clearInterval(interval);
  }, [slides.length]);

  const nextSlide = () => {
    setCurrent(current === slides.length - 1 ? 0 : current + 1);
  };

  const prevSlide = () => {
    setCurrent(current === 0 ? slides.length - 1 : current - 1);
  };

  // Dummy cards for bottom slider
  const bottomCards = [
    { title: "Excavators", image: {heroCard1} },
    { title: "JCB 3DX", image: `${heroCard1}` },
    { title: "Wheel Loaders", image: "/assets/vehicles/loader.jpg" },
    { title: "Cranes", image: "/assets/vehicles/crane.jpg" },
    { title: "Forklifts", image: "/assets/vehicles/forklift.jpg" },
  ];

  return (
    <section className="relative w-full h-[100vh] overflow-hidden">
      {/* Background Images */}
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
            index === current ? "opacity-100" : "opacity-0"
          }`}
          style={{
            backgroundImage: `url(${slide.image})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
      ))}

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Center Content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
        <h1 className="text-4xl md:text-6xl font-extrabold text-white drop-shadow-2xl tracking-wide">
          {slides[current].title}
        </h1>

        <p className="text-lg md:text-xl text-gray-200 mt-4 max-w-2xl">
          {slides[current].subtitle}
        </p>

        {/*<button className="mt-6 px-8 py-3 bg-[#4DB7FF] text-black font-semibold rounded-lg hover:bg-[#38a3e0] transition shadow-lg">
          {slides[current].button}
        </button>*/}
      </div>

      {/* Navigation Arrows */}
      {/*<button
        className="absolute left-5 top-1/2 -translate-y-1/2 text-white p-3 bg-white/10 backdrop-blur-lg border border-white/20 rounded-full hover:bg-white/20 transition"
        onClick={prevSlide}
      >
        <FiChevronLeft size={28} />
      </button>

      {<button
        className="absolute right-5 top-1/2 -translate-y-1/2 text-white p-3 bg-white/10 backdrop-blur-lg border border-white/20 rounded-full hover:bg-white/20 transition"
        onClick={nextSlide}
      >
        <FiChevronRight size={28} />
      </button>}*/}

      {/* Pagination Dots */}
      <div className="absolute bottom-32 left-0 right-0 flex justify-center gap-2">
        {slides.map((_, idx) => (
          <div
            key={idx}
            onClick={() => setCurrent(idx)}
            className={`w-3 h-3 rounded-full cursor-pointer transition ${
              current === idx ? "bg-[#4DB7FF]" : "bg-white/40"
            }`}
          ></div>
        ))}
      </div>

    

      {/* Bottom U-Shaped Card Slider */}
      <div className="absolute bottom-5 left-0 right-0 w-full flex justify-center pointer-events-none">
        <div className="flex gap-6 items-end">
          {/* LEFT SMALL TILTED CARD */}
          <div
            className="relative pointer-events-auto transform -rotate-6 hover:rotate-0 transition-all duration-300 
                    w-[120px] h-[180px] rounded-2xl overflow-hidden 
                    shadow-xl bg-white/10 backdrop-blur-lg border border-white/20"
          >
            <img
              src={heroCard1}
              className="w-full h-full object-cover"
            />
          </div>

          {/* LEFT MEDIUM CARD */}
          <div
            className="relative pointer-events-auto transform -rotate-3 hover:rotate-0 transition-all duration-300 
                    w-[140px] h-[200px] rounded-2xl overflow-hidden 
                    shadow-xl bg-white/10 backdrop-blur-lg border border-white/20"
          >
            <img
              src={heroCard2}
              className="w-full h-full object-cover"
            />
          </div>

          {/* CENTER MAIN CARD (BIGGER) */}
          <div
            className="relative pointer-events-auto transform hover:scale-105 transition-all duration-300 
                    w-[170px] h-[240px] rounded-2xl overflow-hidden 
                    shadow-2xl bg-white/10 backdrop-blur-lg border border-white/20"
          >
            <img
              src={heroCard3}
              className="w-full h-full object-cover"
            />
          </div>

          {/* RIGHT MEDIUM CARD */}
          <div
            className="relative pointer-events-auto transform rotate-3 hover:rotate-0 transition-all duration-300 
                    w-[140px] h-[200px] rounded-2xl overflow-hidden 
                    shadow-xl bg-white/10 backdrop-blur-lg border border-white/20"
          >
            <img
              src={heroCard4}
              className="w-full h-full object-cover"
            />
          </div>

          {/* RIGHT SMALL TILTED CARD */}
          <div
            className="relative pointer-events-auto transform rotate-6 hover:rotate-0 transition-all duration-300 
                    w-[120px] h-[180px] rounded-2xl overflow-hidden 
                    shadow-xl bg-white/10 backdrop-blur-lg border border-white/20"
          >
            <img
              src={heroCard5}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
