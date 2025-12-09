"use client";
import React from "react";
import Image from "next/image";
import { FaCarSide, FaMapMarkedAlt, FaUsers, FaClock } from "react-icons/fa";

const ServicesPage = () => {
  const services = [
    {
      icon: <FaCarSide className="text-4xl text-white mb-3 animate-bounce" />,
      title: "প্রিমিয়াম গাড়ি",
      description: "সকল গাড়ি পরিচ্ছন্ন, এয়ার কন্ডিশনড, সু-রক্ষণাবেক্ষণকৃত এবং আরামদায়ক।",
      gradient: "bg-gradient-to-tr from-blue-400 to-blue-600",
    },
    {
      icon: <FaMapMarkedAlt className="text-4xl text-white mb-3 animate-bounce" />,
      title: "ট্যুর & গাইডেড ট্রিপ",
      description: "কক্সবাজার ও আশেপাশের আকর্ষণীয় স্থান ঘুরে দেখার জন্য সম্পূর্ণ গাইডেড সার্ভিস।",
      gradient: "bg-gradient-to-tr from-purple-400 to-purple-600",
    },
    {
      icon: <FaUsers className="text-4xl text-white mb-3 animate-bounce" />,
      title: "পারিবারিক / গ্রুপ ভ্রমণ",
      description: "বন্ধু ও পরিবারের জন্য নিরাপদ, আরামদায়ক এবং সম্পূর্ণ কাস্টমাইজড সার্ভিস।",
      gradient: "bg-gradient-to-tr from-green-400 to-green-600",
    },
    {
      icon: <FaClock className="text-4xl text-white mb-3 animate-bounce" />,
      title: "২৪/৭ সেবা",
      description: "আমরা সর্বদা প্রস্তুত, দিনের যে কোনো সময় আপনাকে সেবা দিতে।",
      gradient: "bg-gradient-to-tr from-pink-400 to-pink-600",
    },
  ];

  const testimonials = [
    {
      name: "রিয়াজ হোসেন",
      text: "Cox's View Rent A Car দিয়ে ভ্রমণ অত্যন্ত সহজ ও আরামদায়ক হয়ে গেছে। ড্রাইভাররা খুবই ভদ্র।",
    },
    {
      name: "সুমনা আক্তার",
      text: "পরিবারের সাথে কক্সবাজার ভ্রমণে তাদের গাড়ি এবং সার্ভিস অসাধারণ অভিজ্ঞতা দিল।",
    },
    {
      name: "আরিফুল ইসলাম",
      text: "২৪/৭ সার্ভিসের জন্য ধন্যবাদ। খুবই নিরাপদ এবং আরামদায়ক।",
    },
  ];

  return (
    <div className="w-full font-sans">

      {/* HERO SECTION */}
      <div className="relative w-full h-[300px] sm:h-[400px] md:h-[500px] lg:h-[600px]">
        <Image
          src="/img/banar.png"
          alt="Our Services"
          fill
          className="object-cover rounded-b-3xl"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-black/60 flex justify-center items-center">
          <h1 className="text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-center px-4 animate-fade-in">
            আমাদের সার্ভিসসমূহ
          </h1>
        </div>
      </div>

      {/* SERVICES GRID */}
      <div className="px-4 sm:px-10 md:px-20 lg:px-32 py-16 bg-gray-50">
        <h2 className="text-center text-2xl sm:text-3xl md:text-4xl font-bold mb-12">
          কেন আমাদের সেবা ব্যবহার করবেন?
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className={`${service.gradient} p-6 rounded-3xl shadow-lg transform transition duration-500 hover:scale-105 text-center flex flex-col items-center`}
            >
              {service.icon}
              <h3 className="font-bold text-white text-lg mb-2">{service.title}</h3>
              <p className="text-white text-sm">{service.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* WHY CHOOSE US */}
      <div className="px-4 sm:px-10 md:px-20 lg:px-32 py-16 bg-gradient-to-tr from-blue-100 to-purple-200 rounded-t-3xl">
        <h2 className="text-center text-2xl sm:text-3xl md:text-4xl font-bold mb-10">
          কেন আমাদের বেছে নেবেন?
        </h2>
        <ul className="max-w-3xl mx-auto text-gray-700 text-center space-y-4 list-disc list-inside text-lg">
          <li>প্রিমিয়াম এবং সু-রক্ষণাবেক্ষণকৃত গাড়ি।</li>
          <li>অভিজ্ঞ, বন্ধুবৎসল এবং ভদ্র ড্রাইভার।</li>
          <li>২৪/৭ সার্ভিস এবং ব্যক্তিগতকৃত কাস্টমার সাপোর্ট।</li>
          <li>নিরাপদ, আরামদায়ক এবং ঝামেলাহীন ভ্রমণ অভিজ্ঞতা।</li>
        </ul>
      </div>

      {/* TESTIMONIALS */}
      <div className="px-4 sm:px-10 md:px-20 lg:px-32 py-16 bg-gray-50">
        <h2 className="text-center text-2xl sm:text-3xl md:text-4xl font-bold mb-12">
          গ্রাহক মন্তব্য
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-3xl shadow-lg hover:shadow-xl transform transition duration-500 hover:scale-105"
            >
              <p className="text-gray-700 mb-4">"{testimonial.text}"</p>
              <h4 className="font-bold text-gray-900 text-right">- {testimonial.name}</h4>
            </div>
          ))}
        </div>
      </div>

      {/* BOOKING CTA */}
      <div className="text-center py-16 px-4 sm:px-10 md:px-20 lg:px-32 bg-gradient-to-r from-blue-400 to-purple-500 text-white rounded-t-3xl space-y-6">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">
          এখনই বুক করুন!
        </h2>
        <p className="text-lg sm:text-xl">
          আমাদের অভিজ্ঞ ড্রাইভার এবং সু-রক্ষণাবেক্ষণকৃত গাড়ি সহ সেরা ভ্রমণ অভিজ্ঞতা উপভোগ করুন।
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a
            href="tel:01840882436"
            className="bg-white text-[#3B9DF8] px-8 py-3 rounded-full text-lg font-semibold shadow hover:bg-gray-200 transition w-full sm:w-auto text-center"
          >
            📞 কল করুন: +8801840-882436
          </a>
          <a
            href="tel:01600369050"
            className="bg-white text-[#3B9DF8] px-8 py-3 rounded-full text-lg font-semibold shadow hover:bg-gray-200 transition w-full sm:w-auto text-center"
          >
            📞 কল করুন: +8801600-369050
          </a>
        </div>
      </div>

    </div>
  );
};

export default ServicesPage;
