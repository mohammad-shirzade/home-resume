"use client";
import Home from "../page";
import Resume from "../Cv/page";
import Image from "next/image";
import { useRouter, useParams } from "next/navigation";
import Garage from "../garage/page";
export default function Yard() {
 
  const router = useRouter();
   
  const handleClick = () => {
      router.push("/garage");
    };
 
    const handleClick2 = () => {
      router.push("/Cv");
    };


    return (
    <div className="relative w-full h-screen">
      <Image 
        src="/Image/h.png" 
        alt="background" 
        fill
        className="object-cover"
      />

     
      <Image 
      onClick={() => router.back()}
        src="/Image/home-2.png" 
        alt="overlay" 
        width={103} 
        height={103}
        className="absolute ml-179 mt-94 cursor-pointer"
      />
      <Image 
      onClick={() => handleClick()}
        src="/Image/dd.png" 
        alt="overlay" 
        width={310} 
        height={310}
        className="absolute ml-77 mt-98 cursor-pointer"
      />
      <Image 
      onClick={() => handleClick2()}
        src="/Image/tablo.png" 
        alt="overlay" 
        width={510} 
        height={510}
        className="absolute ml-227 mt-124 cursor-pointer"
      />
    </div>
  );
}
