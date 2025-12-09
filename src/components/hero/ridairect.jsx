"use client";
import Link from "next/link";
import React from "react";

const Ridairect = () => {
  return (
    <section className="w-full px-4 sm:px-10 md:px-20 lg:px-32 py-12 bg-gradient-to-r from-blue-50 to-purple-50 rounded-3xl">
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-10 text-gray-900">
        Explore Our Pages
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {/* Service Link */}
        <Link
          href="/page/service"
          className="bg-white rounded-3xl shadow-lg p-8 flex flex-col items-center justify-center text-center hover:shadow-2xl hover:scale-105 transition-transform duration-500"
        >
          <h3 className="text-xl sm:text-2xl font-semibold mb-2 text-[#3B9DF8]">
            Our Services
          </h3>
          <p className="text-gray-600 text-sm sm:text-base">
            Discover the premium services we offer to make your journey smooth
            and memorable.
          </p>
        </Link>

        {/* About Link */}
        <Link
          href="/page/about"
          className="bg-white rounded-3xl shadow-lg p-8 flex flex-col items-center justify-center text-center hover:shadow-2xl hover:scale-105 transition-transform duration-500"
        >
          <h3 className="text-xl sm:text-2xl font-semibold mb-2 text-[#3B9DF8]">
            About Us
          </h3>
          <p className="text-gray-600 text-sm sm:text-base">
            Learn more about our story, mission, and how we provide top-notch
            services.
          </p>
        </Link>
      </div>
    </section>
  );
};

export default Ridairect;
