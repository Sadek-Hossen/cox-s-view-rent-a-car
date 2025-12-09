"use client"
import React, { useState, useEffect } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

const HeroSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    { id: 1, imgSrc: "https://img.freepik.com/free-psd/black-isolated-car_23-2151852894.jpg?semt=ais_hybrid&w=740&q=80" },
    { id: 2, imgSrc: "https://global.toyota/pages/models/images/20191018/thumbnail/noah_w610_01.jpg" },
    { id: 3, imgSrc: "https://static.foxdealer.com/global/2023/12/15af403137cc3ba42ff0-hero_cars.png" },
    { id: 4, imgSrc: "https://vehicle-images.dealerinspire.com/cdaf-110008689/thumbnails/large/1FA6P8CF8S5402512/a1acb198906e6daaa3fde62fc36d2bb0.jpg" },
    { id: 5, imgSrc: "https://imgcdn.zigwheels.vn/medium/gallery/exterior/9/958/honda-hr-v-18808.jpg" },
  ];

  // Auto-slide every 3 seconds
  useEffect(() => {
    const autoSlide = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 3000);
    return () => clearInterval(autoSlide);
  }, [slides.length]);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <div className="relative w-full h-[70vh] sm:h-[75vh] md:h-[85vh] lg:h-[95vh] overflow-hidden">

      {/* Fixed Marquee at Top */}
     

      {/* Carousel Slide as Background */}
      <div
        className="w-full h-full bg-center bg-cover transition-all duration-700"
        style={{ backgroundImage: `url(${slides[currentSlide].imgSrc})` }}
      ></div>

      {/* Centered Overlay Text */}
    <div className="absolute 
    top-1/2 left-1/2 
    -translate-x-1/2 -translate-y-1/2 
    bg-teal-300 bg-opacity-90 
    p-3 sm:p-5 md:p-7 lg:p-10 
    rounded-xl 
    w-[80%] sm:w-[70%] md:w-[50%] lg:w-[40%]
    h-auto 
    text-center 
    z-20 
    text-xl sm:text-2xl md:text-4xl lg:text-5xl font-bold">

  Cox's View Rent A Car <br />
  <span className="text-base sm:text-lg md:text-xl lg:text-2xl font-medium">
    From Cox's Bazar
  </span>
</div>

      {/* Left Arrow */}
      <FiChevronLeft
        onClick={prevSlide}
        className="absolute top-1/2 left-3 sm:left-4 md:left-5 -translate-y-1/2 z-30 text-white hover:text-black text-2xl sm:text-3xl bg-teal-600 md:text-4xl lg:text-5xl cursor-pointer hover:bg-white/20 rounded-full p-1 transition-all duration-300"
      />

      {/* Right Arrow */}
      <FiChevronRight
        onClick={nextSlide}
        className="absolute top-1/2 right-3 bg-teal-600 sm:right-4 md:right-5 -translate-y-1/2 z-30 text-white hover:text-black text-2xl sm:text-3xl md:text-4xl lg:text-5xl cursor-pointer hover:bg-white/20 rounded-full p-1 transition-all duration-300"
      />
    </div>
  );
};

export default HeroSection;
