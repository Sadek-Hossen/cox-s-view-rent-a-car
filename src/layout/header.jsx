
"use client"
import React, {useState} from "react";

// react icons
import {IoIosSearch} from "react-icons/io";
import { FaWhatsapp } from "react-icons/fa6";
import {TbBrandGithubFilled} from "react-icons/tb";
import {CiMenuFries} from "react-icons/ci";
import Link from "next/link";
import Image from "next/image";

const ResponsiveNavbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false)

    return (
        <nav className="flex items-center bg-teal-300  md:px-20 py-3 mx-auto justify-between w-full relative">

            {/* logo */}
          <Link href={"/"}>
            <Image width={100} height={100} src="/img/logo.jpg" alt="logo" className="w-[60px] rounded-full "/>
          </Link>

            {/* nav menus */}
            <ul className="items-center gap-[20px] text-[1rem] text-[#424242] md:flex hidden">
           <Link href={"/"}>
                <li className="hover:border-b-[#3B9DF8] border-b-[2px] border-transparent transition-all duration-500 cursor-pointer dark:text-[#abc2d3] hover:text-[#3B9DF8] capitalize">home</li>
                </Link>
           <Link href={"/page/about"}>
                <li className="hover:border-b-[#3B9DF8] border-b-[2px] border-transparent transition-all duration-500 cursor-pointer dark:text-[#abc2d3] hover:text-[#3B9DF8] capitalize">about
                    us
                </li>
           </Link>
                <Link href={"/page/service"}>
                <li className="hover:border-b-[#3B9DF8] border-b-[2px] border-transparent transition-all duration-500 cursor-pointer dark:text-[#abc2d3] hover:text-[#3B9DF8] capitalize">services</li>
                </Link>
              
            </ul>

            {/* search bar and community links */}
            <div className="flex items-center gap-[10px]">
               
                <FaWhatsapp
                    className="text-[1.6rem] dark:text-[#abc2d3] text-[#424242] cursor-pointer hover:text-[#3B9DF8] transition-all duration-500 "/>
        <Link
  href="https://wa.me/8801840882436?text=%E0%A6%B9%E0%A7%8D%E0%A6%AF%E0%A6%BE%E0%A6%B2%E0%A7%8B%20%E0%A6%AD%E0%A6%BE%E0%A6%87%2C%20%E0%A6%86%E0%A6%AE%E0%A6%BE%E0%A6%B0%20%E0%A6%97%E0%A6%BE%E0%A7%9C%E0%A6%BF%20%E0%A6%AD%E0%A6%BE%E0%A7%9C%E0%A6%BE%20%E0%A6%B2%E0%A6%BE%E0%A6%97%E0%A6%AC%E0%A7%87
"
  target="_blank"
  rel="noopener noreferrer"
  className="text-[1.6rem] dark:text-[#abc2d3] text-[#424242] cursor-pointer hover:text-[#3B9DF8] transition-all duration-500"
>
  +8801840882436
</Link>
  

                <CiMenuFries
                    className="text-[1.6rem] dark:text-[#abc2d3] text-[#424242] cursor-pointer md:hidden flex"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}/>
            </div>

            {/* mobile sidebar */}
            <aside
                className={` ${isMenuOpen ? "translate-x-0 opacity-100 z-20" : "translate-x-[200px] opacity-0 z-[-1]"} md:hidden bg-[#3B9DF8] p-4 text-center absolute top-[60px] dark:bg-slate-700 right-0 w-full sm:w-[300px] rounded-md transition-all duration-300`}>

             
                <ul className="items-center gap-[20px] text-[1rem] text-white flex flex-col">
                    <li className="hover:border-b-[#3B9DF8] dark:text-[#abc2d3] border-b-[2px] border-transparent transition-all duration-500 cursor-pointer capitalize">home</li>
                    <li className="hover:border-b-[#3B9DF8] dark:text-[#abc2d3] border-b-[2px] border-transparent transition-all duration-500 cursor-poin ter capitalize">about
                        us
                    </li>
                    <li className="hover:border-b-[#3B9DF8] dark:text-[#abc2d3] border-b-[2px] border-transparent transition-all duration-500 cursor-pointer capitalize">services</li>
                </ul>

            </aside>

        </nav>
    );
};

export default ResponsiveNavbar;
          