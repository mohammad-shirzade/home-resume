"use client";
import { useSelector } from "react-redux";
import { useRouter } from "next/navigation";
import { RootState } from "@reduxjs/toolkit/query";

export default function kitchen() {
  const router= useRouter();
  const kitchenLight = useSelector((state: RootState) => state.light.kitchen);


  return (
    <div className="bg-gray-800 h-184 ">
      <div>.</div>
      <div className="flex flex-col mx-20 mt-10 border-8 h-150 bg-gray-500">
        <div className="flex flex-row">
<img src="/Image/kitchen-1.png" width={1000}/>
<img 
  src={kitchenLight ? "/Image/on-2.png" : "/Image/off-2.png"}
  className="h-30"
/>  


          

        </div>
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
