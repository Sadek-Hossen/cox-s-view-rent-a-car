"use client";
import React, { useState } from "react";
import { FaStar } from "react-icons/fa";

const ReviewSection = () => {
  const [reviews, setReviews] = useState([
    {
      name: "রিয়াজ হোসেন",
      review: "Cox's View Rent A Car দিয়ে ভ্রমণ অত্যন্ত সহজ এবং আরামদায়ক।",
      rating: 5,
    },
    {
      name: "সুমনা আক্তার",
      review: "পরিবারের সাথে কক্সবাজার ভ্রমণে তাদের সার্ভিস অসাধারণ অভিজ্ঞতা দিল।",
      rating: 4,
    },
    {
      name: "তাহমিনা করিম",
      review: "ড্রাইভাররা খুবই ভদ্র এবং গাড়িগুলো সম্পূর্ণ পরিষ্কার ছিল।",
      rating: 5,
    },
    {
      name: "মোঃ সাজিদুল",
      review: "ভ্রমণটি ছিল আরামদায়ক এবং ঝামেলাহীন।",
      rating: 4,
    },
    {
      name: "সালমা আক্তার",
      review: "বুকিং প্রক্রিয়াটি খুব সহজ এবং দ্রুত।",
      rating: 5,
    },
    {
      name: "রাফিুল ইসলাম",
      review: "সেবার মান অসাধারণ এবং ড্রাইভাররা সময়ের সাথে arrived।",
      rating: 5,
    },
    {
      name: "জাহিদা পারভীন",
      review: "মূল্য সাশ্রয়ী এবং গাড়ি আরামদায়ক ছিল।",
      rating: 4,
    },
    {
      name: "আফসানা রহমান",
      review: "পর্যটন যাত্রায় তাদের সার্ভিস সত্যিই প্রশংসনীয়।",
      rating: 5,
    },
    {
      name: "মোঃ হানিফ",
      review: "গাড়ি এবং ড্রাইভার দুইই খুব পেশাদার।",
      rating: 5,
    },
    {
      name: "নূর জাহান",
      review: "আমাদের পরিবারের জন্য এটি একটি স্মরণীয় ভ্রমণ ছিল।",
      rating: 4,
    }
  ]);

  const [formData, setFormData] = useState({
    name: "",
    review: "",
    rating: 0,
  });

  const [showAll, setShowAll] = useState(false); // "More" toggle

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.review || formData.rating === 0){
      alert("Form empty")
  return
    } ;
    setReviews([formData, ...reviews]);
    setFormData({ name: "", review: "", rating: 0 });
  };

  // Show only first 4 reviews initially
  const displayedReviews = showAll ? reviews : reviews.slice(0, 4);

  return (
    <div className="w-full px-4 sm:px-10 md:px-20 lg:px-32 py-16 bg-gradient-to-r from-blue-50 to-purple-50 rounded-3xl">
      {/* Section Heading */}
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-12 text-gray-900">
        গ্রাহক মন্তব্য
      </h2>

      {/* Reviews Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
        {displayedReviews.map((rev, index) => (
          <div
            key={index}
            className="bg-white p-6 rounded-3xl shadow-lg hover:shadow-xl transform transition duration-500 hover:scale-105"
          >
            <div className="flex items-center mb-3">
              {[...Array(rev.rating)].map((_, i) => (
                <FaStar key={i} className="text-yellow-400 mr-1" />
              ))}
            </div>
            <p className="text-gray-700 mb-3">"{rev.review}"</p>
            <h4 className="font-bold text-gray-900 text-right">- {rev.name}</h4>
          </div>
        ))}
      </div>

      {/* More Button */}
      {reviews.length > 4 && (
        <div className="text-center mb-16">
          <button
            onClick={() => setShowAll(!showAll)}
            className="bg-gradient-to-r from-blue-400 to-purple-500 text-white px-6 py-3 rounded-full font-semibold shadow-lg hover:from-blue-500 hover:to-purple-600 transition"
          >
            {showAll ? "কম দেখান" : "আরও দেখুন"}
          </button>
        </div>
      )}

      {/* Review Form */}
      <div className="bg-white p-8 rounded-3xl shadow-lg max-w-3xl mx-auto">
        <h3 className="text-xl sm:text-2xl font-bold mb-6 text-center">আপনার মতামত দিন</h3>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="text"
            name="name"
            placeholder="আপনার নাম"
            value={formData.name}
            onChange={handleChange}
            className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <textarea
            name="review"
            placeholder="আপনার রিভিউ লিখুন"
            value={formData.review}
            onChange={handleChange}
            className="border border-gray-300 rounded-lg px-4 py-2 h-32 focus:outline-none focus:ring-2 focus:ring-blue-400 resize-none"
          ></textarea>

          <div className="flex items-center gap-2">
            <span>রেটিং:</span>
            {[1, 2, 3, 4, 5].map((star) => (
              <FaStar
                key={star}
                className={`cursor-pointer ${
                  formData.rating >= star ? "text-yellow-400" : "text-gray-300"
                }`}
                onClick={() => setFormData({ ...formData, rating: star })}
              />
            ))}
          </div>

          <button
            type="submit"
            className="bg-gradient-to-r from-blue-400 to-purple-500 text-white px-6 py-3 rounded-full font-semibold shadow-lg hover:from-blue-500 hover:to-purple-600 transition"
          >
            রিভিউ জমা দিন
          </button>
        </form>
      </div>
    </div>
  );
};

export default ReviewSection;
