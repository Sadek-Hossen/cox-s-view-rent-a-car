// "use client"
// import Index from "@/main";
// import Image from "next/image";

// export default function Home() {
//   return (
//     <div>
//        <Index />
//     </div>
//   );
// }
// src/app/page.js

import Script from "next/script";
import HomeClient from "./home-client";

export const metadata = {
  title: "Home",
  description: "Best rent a car service in Cox's Bazar",
};

export default function HomePage() {
  return (
    <>
      {/* Structured Data for Local Business */}
      <Script
        id="local-business"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            name: "Cox's View Rent A Car",
            address: {
              "@type": "PostalAddress",
              addressLocality: "Cox's Bazar",
              addressCountry: "BD",
            },
            url: "https://cox-s-view-rent-a-car.vercel.app",
          }),
        }}
      />
      
      {/* Client Component */}
      <HomeClient />
    </>
  );
}
