"use client";
import React from "react";
import Image from "next/image";
import { FaCarSide, FaClock, FaSmile, FaShieldAlt } from "react-icons/fa";

const AboutPage = () => {
  return (
    <div className="w-full">

      {/* HERO SECTION */}
      <div className="relative w-full h-[250px] sm:h-[300px] md:h-[400px] lg:h-[500px]">
        <Image
          src="/img/banar.png"
          alt="Cox's View Rent A Car"
          fill
          className="object-cover rounded-b-3xl"
        />
      
      </div>

      {/* INTRO SECTION */}
      <div className="px-4 mt-28 sm:px-10 md:px-20 lg:px-32 text-center py-10">
        <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-4">
          নির্ভরযোগ্য • আরামদায়ক • সাশ্রয়ী
        </h2>

        <p className="text-gray-600 leading-relaxed text-[0.95rem] sm:text-[1rem] md:text-[1.1rem] lg:text-[1.15rem]">
          কক্সবাজারের সবচেয়ে বিশ্বস্ত, নির্ভরযোগ্য এবং জনপ্রিয় গাড়ি ভাড়া পরিষেবাগুলির একটি হল <strong>Cox’s View Rent A Car</strong>। বছরের পর বছর আমরা পর্যটক, পরিবার, কর্পোরেট টিম এবং ব্যক্তিগত ভ্রমণকারীদের ভরসার নাম হয়ে উঠেছি। আমাদের লক্ষ্য হলো প্রতিটি গ্রাহককে সর্বোচ্চ মানের নিরাপদ, আরামদায়ক এবং ঝামেলাহীন ভ্রমণ অভিজ্ঞতা প্রদান করা।
          <br /><br />
          পারিবারিক ভ্রমণ, বন্ধুবান্ধবের সাথে ঘুরতে যাওয়া, ব্যবসায়িক সফর, অফিসিয়াল প্রোগ্রাম, স্কুল-কলেজ ট্রান্সপোর্ট, কিংবা বিমানবন্দর থেকে পিকআপ ও হোটেল ড্রপ—যেকোনো প্রয়োজনে আমরা পেশাদার, অভিজ্ঞ এবং ভদ্র ড্রাইভারসহ সু-রক্ষণাবেক্ষণকৃত, সম্পূর্ণ পরিষ্কার এবং আরামদায়ক গাড়ি সরবরাহ করি। 
          <br /><br />
          আমাদের প্রতিটি যানবাহন নিয়মিত সার্ভিসিং করা হয় এবং ভ্রমণের সময় আপনার সম্পূর্ণ সুরক্ষা নিশ্চিত করতে সকল প্রয়োজনীয় সেফটি চেক অতিক্রম করে। তাই Cox’s View Rent A Car–এ বুকিং করলে আপনি শুধু গাড়ি নেন না—নেন একটি নিশ্চিন্ত, মসৃণ, নিরাপদ ও উপভোগ্য ভ্রমণের প্রতিশ্রুতি। 
          <br /><br />
          আপনার ভ্রমণটি আরও আরামদায়ক, স্মরণীয় এবং উদ্বেগমুক্ত করতে আমরা প্রতিটি বুকিংয়ে ব্যক্তিগতকৃত কাস্টমার সাপোর্ট দিয়ে থাকি। আপনার গন্তব্য যাই হোক না কেন—আমরা সর্বদা প্রস্তুত আপনাকে সেরা সেবা দিতে।
        </p>
      </div>

      {/* WHY CHOOSE US SECTION */}
      <div className="px-4 sm:px-10 md:px-20 lg:px-32 py-10 bg-gray-50 rounded-3xl">
        <h2 className="text-center text-xl sm:text-2xl md:text-3xl font-bold mb-10">
          কেন আমাদের বেছে নেবেন?
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg text-center transition">
            <FaCarSide className="text-4xl text-[#3B9DF8] mx-auto mb-3" />
            <h3 className="font-bold text-lg">প্রিমিয়াম গাড়ি</h3>
            <p className="text-gray-600 text-sm mt-2">
              আমাদের সব গাড়ি পরিচ্ছন্ন, এয়ার কন্ডিশনড, সু-রক্ষণাবেক্ষণকৃত এবং সম্পূর্ণ আরামদায়ক।
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg text-center transition">
            <FaClock className="text-4xl text-[#3B9DF8] mx-auto mb-3" />
            <h3 className="font-bold text-lg">২৪/৭ সেবা</h3>
            <p className="text-gray-600 text-sm mt-2">
              আমরা সর্বদা প্রস্তুত, দিনের যে কোনো সময় আপনাকে সেবা দিতে।
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg text-center transition">
            <FaSmile className="text-4xl text-[#3B9DF8] mx-auto mb-3" />
            <h3 className="font-bold text-lg">বন্ধুবৎসল ড্রাইভার</h3>
            <p className="text-gray-600 text-sm mt-2">
              অভিজ্ঞ এবং ভদ্র ড্রাইভাররা আপনার নিরাপত্তা এবং আরাম নিশ্চিত করে।
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg text-center transition">
            <FaShieldAlt className="text-4xl text-[#3B9DF8] mx-auto mb-3" />
            <h3 className="font-bold text-lg">নিরাপদ ও সুরক্ষিত</h3>
            <p className="text-gray-600 text-sm mt-2">
              আপনার নিরাপত্তা আমাদের অগ্রাধিকার—প্রতিটি যাত্রা পর্যবেক্ষণ ও বিশ্বাসযোগ্য।
            </p>
          </div>
        </div>
      </div>

      {/* MISSION SECTION */}
      <div className="px-4 sm:px-10 md:px-20 lg:px-32 py-12">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-6">
          আমাদের লক্ষ্য
        </h2>

        <p className="text-gray-600 leading-relaxed text-[0.95rem] sm:text-[1rem] md:text-[1.1rem] lg:text-[1.15rem] max-w-3xl mx-auto text-center">
          আমাদের লক্ষ্য সহজ:  
          <br />
          <span className="font-semibold text-gray-800">
            “আপনার যাত্রা নিরাপদ, মসৃণ এবং স্মরণীয় করা।” 
          </span>
          <br /><br />
          প্রিমিয়াম যানবাহন, প্রশিক্ষিত ড্রাইভার, সাশ্রয়ী মূল্য এবং গ্রাহক-কেন্দ্রিক সেবার মাধ্যমে আমরা কক্সবাজারের সেরা কার রেন্টাল কোম্পানি হতে চাই।
        </p>
      </div>

      {/* CONTACT CTA */}
      <div className="text-center py-12 px-4 sm:px-10 md:px-20 lg:px-32 space-y-5">
        <h2 className="text-xl md:text-2xl font-bold mb-3">
          এখনই গাড়ি দরকার?
        </h2>
        <p className="text-gray-600 mb-5">
          আমাদের ফোন করুন — আমরা সর্বদা আপনাকে সেবা দিতে প্রস্তুত।
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a
            href="tel:01840882436"
            className="bg-[#3B9DF8] text-white px-8 py-3 rounded-full text-lg shadow hover:bg-[#1f8aeb] transition w-full sm:w-auto text-center"
          >
            📞 কল করুন: +8801840-882436
          </a>

          <a
            href="tel:01600369050"
            className="bg-[#3B9DF8] text-white px-8 py-3 rounded-full text-lg shadow hover:bg-[#1f8aeb] transition w-full sm:w-auto text-center"
          >
            📞 কল করুন: +8801600-369050
          </a>
        </div>

        <div className="bg-[#3B9DF8] text-white px-8 py-3 rounded-full text-lg shadow w-full sm:w-2/5 mx-auto text-center">
          📧 Email: jahadul174@gmail.com
        </div>
      </div>

    </div>
  );
};

export default AboutPage;
