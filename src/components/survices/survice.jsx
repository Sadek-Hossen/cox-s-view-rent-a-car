import Image from "next/image";
import React from "react";

const cardData = [
  {
    id: 1,
    name: "X-Noah",
    title: "Toyota X-Noah – জনপ্রিয় ৮ সিটের ফ্যামিলি কার",
    details:
      "বাংলাদেশে সবচেয়ে জনপ্রিয় X-Noah গাড়ি। ফ্যামিলি ট্রাভেল, বাইরে ঘুরতে যাওয়া বা অফিসিয়াল কাজে খুব আরামদায়ক।",
    call: "Call for Rent",
    whatsapp: "https://wa.me/8801840882436?text=আমি X-Noah গাড়ি ভাড়া নিতে চাই",
    img: "https://global.toyota/pages/models/images/noah/noah_ogp_02.jpg",
  },
  {
    id: 2,
    name: "HIACE",
    title: "Toyota Hiace – 12 Seaters Family/Office Tour Vehicle",
    details:
      "ট্যুর, স্কুল পিক-ড্রপ বা অফিসিয়াল কাজে অন্যতম জনপ্রিয় Toyota Hiace। 12 জন পর্যন্ত আরামে ভ্রমণের সুবিধা।",
    call: "Call for Rent",
    whatsapp: "https://wa.me/8801840882436?text=আমি HIACE গাড়ি ভাড়া নিতে চাই",
    img: "https://navanalimited.com/cmsimages/E_6X-adnVoqSemaNLY_PqLNV7Uc=/2150/width-1920%7Cformat-avif/Hiace_12-15.png",
  },
  {
    id: 3,
    name: "Allion",
    title: "Toyota Allion – Luxury Sedan",
    details:
      "আরামদায়ক long drive, অফিস ট্রাভেল বা ফ্যামিলি রাইডের জন্য Toyota Allion একটি perfect sedan।",
    call: "Call for Rent",
    whatsapp: "https://wa.me/8801840882436?text=আমি Allion গাড়ি ভাড়া নিতে চাই",
    img: "https://www.tbsnews.net/sites/default/files/styles/big_3/public/images/2024/05/19/img_0136.jpg",
  },
  {
    id: 4,
    name: "Premio",
    title: "Toyota Premio – Premium Luxury Sedan",
    details:
      "বাংলাদেশে সবচেয়ে চাহিদাসম্পন্ন sedan গাড়িগুলোর একটি। Smooth driving experience এবং premium comfort।",
    call: "Call for Rent",
    whatsapp: "https://wa.me/8801840882436?text=আমি Premio গাড়ি ভাড়া নিতে চাই",
    img: "https://sbimotor.com/uploads/car/images/97720/5720699_carP_l_1_jpg20220722-1230-1x31swj.jpg",
  },
  {
    id: 5,
    name: "Noah Hybrid",
    title: "Toyota Noah Hybrid – Fuel Efficient MPV",
    details:
      "Hybrid প্রযুক্তির কারণে কম তেলে বেশি মাইলেজ। পরিবারের জন্য spacious এবং smooth driving।",
    call: "Call for Rent",
    whatsapp: "https://wa.me/8801840882436?text=আমি Noah Hybrid গাড়ি ভাড়া নিতে চাই",
    img: "https://www.carsandstars.com.sg/wp-content/uploads/2021/09/toyota-noah-hybrid-exterior-front-side.jpg",
  },
  {
    id: 6,
    name: "Axio",
    title: "Toyota Axio – Budget Friendly Sedan",
    details:
      "কম বাজেটে সেরা sedan গাড়ি। অফিস-ফ্যামিলি কাজে দারুণ আরামদায়ক এবং সাশ্রয়ী।",
    call: "Call for Rent",
    whatsapp: "https://wa.me/8801840882436?text=আমি Axio গাড়ি ভাড়া নিতে চাই",
    img: "https://www.carscoops.com/wp-content/uploads/2025/02/Toyota-Corolla-Axio-main.jpg",
  },
  {
    id: 7,
    name: "Corolla Cross",
    title: "Toyota Corolla Cross – Luxury SUV",
    details:
      "মডার্ন SUV, লং ড্রাইভ এবং অফিসিয়াল কাজে perfect। Comfort, power এবং premium interior।",
    call: "Call for Rent",
    whatsapp: "https://wa.me/8801840882436?text=আমি Corolla Cross গাড়ি ভাড়া নিতে চাই",
    img: "https://cartheorybd.com/wp-content/uploads/2023/12/Toyota-Corolla-Cross-Price-in-Bangladesh.jpg",
  },
  {
    id: 8,
    name: "CHR",
    title: "Toyota C-HR – Stylish Hybrid SUV",
    details:
      "Sporty look, hybrid engine এবং premium comfort সহ একটি জনপ্রিয় SUV গাড়ি।",
    call: "Call for Rent",
    whatsapp: "https://wa.me/8801840882436?text=আমি C-HR গাড়ি ভাড়া নিতে চাই",
    img: "https://cartheorybd.com/wp-content/uploads/2023/11/Toyota-CHR-Price-in-Bangladesh.jpg",
  },
  {
    id: 9,
    name: "Prado",
    title: "Land Cruiser Prado – Luxury Powerful Jeep",
    details:
      "Long tour, hilly area বা VIP ride এর জন্য Prado একটি premium এবং শক্তিশালী Jeep।",
    call: "Call for Rent",
    whatsapp: "https://wa.me/8801840882436?text=আমি Prado গাড়ি ভাড়া নিতে চাই",
    img: "https://musaagroup.com/wp-content/uploads/2025/04/Toyota-Land-Cruiser-Prado-Exterior.webp",
  },
  {
    id: 10,
    name: "Alphard",
    title: "Toyota Alphard – VIP Luxury MPV",
    details:
      "Top-level luxury গাড়ি। VIP transport, family tour এবং business class ride এর জন্য perfect।",
    call: "Call for Rent",
    whatsapp: "https://wa.me/8801840882436?text=আমি Alphard গাড়ি ভাড়া নিতে চাই",
    img: "https://www.leco.com.sg/wp-content/uploads/2024/02/20240229_Leco-Automotive_AC-004-min-scaled.jpg",
  },
];

function Survice() {
  return (
    <div className="px-4 py-8">
         <div className=" bg-black bg-opacity-70 my-4 w-full z-40">
        <marquee className="text-white text-sm sm:text-base md:text-lg lg:text-2xl font-semibold px-4 py-2">
          আসসালামু আলাইকুম! Cox's View Rent A Car-এ আপনাকে আন্তরিকভাবে স্বাগতম। আমরা গত ৬ বছর ধরে বিশ্বাসযোগ্যতার সঙ্গে সারাদেশে গাড়ি ভাড়া পরিষেবা দিয়ে আসছি, বিশেষ করে Cox's Bazar পর্যটন নগরীসহ। আমাদের কাছ থেকে আপনি সব ধরনের গাড়ি সহজ ও স্বল্প মূল্যে ভাড়া করতে পারবেন। আমাদের সেবা পাওয়া যায়: টেকনাফ, বান্দরবান, রাঙ্গামাটি, সিলেট, স্রিমঙ্গল, ইনানী, হিমছড়ি সহ বাংলাদেশের সকল জায়গায়। আমাদের সাথে যাত্রা করুন নিরাপদ, আরামদায়ক ও সাশ্রয়ী গাড়ি ভাড়ার অভিজ্ঞতার জন্য!
        </marquee>
      </div>
      <h1 className="text-2xl font-bold mb-6 text-center">আমাদের সার্ভিস সমূহ :</h1>

      <div className="grid sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
        {cardData.map((item) => (
          <div
            key={item.id}
            className="
              bg-white rounded-xl shadow-md p-4 border 
              flex flex-col h-full 
              transform transition-all duration-300 
              hover:-translate-y-2 hover:shadow-2xl hover:border-blue-500
              opacity-0 animate-[fadeIn_0.7s_ease-in-out_forwards]
            "
          >
            {/* Image */}
            <div className="overflow-hidden rounded-lg">
              <Image
                width={400}
                height={400}
                src={item.img}
                alt={item.name}
                className="w-full h-48 object-cover rounded-lg transform transition duration-500 hover:scale-110"
              />
            </div>

            {/* Title */}
            <h2 className="text-lg font-semibold mt-3">{item.title}</h2>

            {/* Description */}
            <p className="text-gray-600 text-sm mt-2 flex-grow">
              {item.details}
            </p>

            {/* Buttons */}
            <div className="flex md:gap-3 justify-between mt-4">
              <a
                href="tel:01840882436"
                className="
                  bg-blue-600 text-white px-4 py-2 rounded-lg 
                  hover:bg-blue-700 text-sm 
                  transition duration-300 active:scale-90
                "
              >
                {item.call}
              </a>

              <a
                href={item.whatsapp}
                target="_blank"
                className="
                  bg-green-600 text-white px-4 py-2 rounded-lg 
                  hover:bg-green-700 text-sm 
                  transition duration-300 active:scale-90
                "
              >
              01840882436  WhatsApp
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* Fade-in keyframes */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0px); }
        }
      `}</style>
    </div>
  );
}

export default Survice;
