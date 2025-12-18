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
import HomeClient from "./home-client";

export const metadata = {
  title: "Home",
  description: "Best rent a car service in Cox's Bazar",
};

export default function HomePage() {
  return <HomeClient />;
}