"use client";
import Yard from "../yard/page";
import Image from "next/image";
import { useRouter, useParams } from "next/navigation";

export default function Garage () {
    const router = useRouter();
    const handleClick = () => {
      router.push("/");
    };
 
    return (
        <div className="bg-gray-800 h-184 ">
            <div >.</div>
    <div className="h-150 border-8 mt-10 mx-20">
     <img src="/Image/garage.png" width={1500}className="h-146"/>

     
     
    </div>
    <div className="mx-170">
        <img
          onClick={() => router.back()}
          className="rounded-4xl cursor-pointer"
          src="/Image/back.jpg"
          width={70}
        />
      </div>
    </div>
  );
}
