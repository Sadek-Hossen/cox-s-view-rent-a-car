"use client"
import React from "react";

// react icons
import { CgFacebook } from "react-icons/cg";
import { BsInstagram, BsLinkedin, BsTwitter } from "react-icons/bs";
import { SlArrowUp } from "react-icons/sl";
import Image from "next/image";
import Link from "next/link";

const ResponsiveFooter = () => {
  return (
    <footer className="bg-white dark:bg-slate-900 shadow-md rounded-xl w-full px-4 md:px-6 py-6 relative">

      {/* MAIN FLEX */}
      <div className="w-full flex flex-col md:flex-row justify-between items-center md:items-start gap-10 pb-[130px]">

        {/* LEFT SECTION */}
        <div className="flex flex-col items-center md:items-start gap-4 w-full md:w-1/2">
          <Image
            width={100}
            height={100}
            src="/img/logo.jpg"
            alt="logo"
            className="w-[150px] rounded-lg"
          />

          <p className="text-[0.9rem] dark:text-[#abc2d3] text-center md:text-start text-gray-600">
            Cox’s View Rent A Car is one of the most reliable and customer-friendly car
            rental services in Cox’s Bazar. We provide comfortable, safe, and affordable
            vehicles for your family trips, business travel, airport pickup, hotel drop,
            tourism, and long-route journeys.
          </p>
            <Link href={"https://wa.me/8801840882436?text=%E0%A6%B9%E0%A7%8D%E0%A6%AF%E0%A6%BE%E0%A6%B2%E0%A7%8B%20%E0%A6%AD%E0%A6%BE%E0%A6%87%2C%20%E0%A6%86%E0%A6%AE%E0%A6%BE%E0%A6%B0%20%E0%A6%97%E0%A6%BE%E0%A7%9C%E0%A6%BF%20%E0%A6%AD%E0%A6%BE%E0%A7%9C%E0%A6%BE%20%E0%A6%B2%E0%A6%BE%E0%A6%97%E0%A6%AC%E0%A7%87"}>
            
         
          <button className="py-3 px-6 rounded-full bg-[#3B9DF8] text-white">
            Contact Us
          </button>
          </Link>
        </div>

        {/* RIGHT SECTION */}
        <div className="flex flex-col items-center md:items-end gap-4 w-full md:w-1/2">
          <h2 className="text-lg font-semibold dark:text-[#abc2d3] text-gray-700">
            Follow Us
          </h2>

          <div className="flex gap-[15px] text-black">
            <Link href={"https://www.facebook.com/coxbazarrentacarr"} className="text-[1.3rem] dark:bg-slate-800 dark:text-[#abc2d3] p-2 cursor-pointer rounded-full bg-white text-[#424242] shadow-md">
              <CgFacebook />
            </Link>
            <a className="text-[1.2rem] dark:bg-slate-800 dark:text-[#abc2d3] p-2 cursor-pointer rounded-full bg-white text-[#424242] shadow-md">
              <BsTwitter />
            </a>
            <a className="text-[1.2rem] dark:bg-slate-800 dark:text-[#abc2d3] p-2 cursor-pointer rounded-full bg-white text-[#424242] shadow-md">
              <BsInstagram />
            </a>
            <a className="text-[1.2rem] dark:bg-slate-800 dark:text-[#abc2d3] p-2 cursor-pointer rounded-full bg-white text-[#424242] shadow-md">
              <BsLinkedin />
            </a>
          </div>
        </div>

      </div>

      {/* BOTTOM BAR */}
      <div className="z-30 absolute bottom-3 left-0 right-0 px-4 md:px-6 flex items-center justify-between w-full">
        <p className="text-[0.9rem] text-gray-300">© 2025 All Rights Reserved</p>

<Link href={"/"}>
        <SlArrowUp className="p-2 rounded-full border border-gray-300 cursor-pointer text-[2rem] text-gray-300" />

</Link>
      </div>

      {/* BACKGROUND IMAGES */}
      <Image
      width={300}
      height={300}
        src="https://i.ibb.co/zNk7XT4/Rectangle-97.png"
        alt="bg"
        className="absolute bottom-[20px] sm:bottom-0 left-0 right-0 z-10 rounded-b-xl"
      />

      <Image
      width={300}
      height={300}
        src="https://i.ibb.co/0mp2FwS/Rectangle-95.png"
        alt="bg"
        className="absolute bottom-0 left-0 right-0 z-10 rounded-b-xl"
      />

    </footer>
  );
};

export default ResponsiveFooter;
