"use client";

import Room from "../Room/[id]/page";
import { useParams, useRouter } from "next/navigation";
export default function Hall() {
  const router = useRouter();
  const backgroundStyle = {
    backgroundImage: "url('/Image/2222.jpg')",
    backgroundSize: "cover",
    width: 1378,
    height: 600,
  };

  return (
    <div className="bg-gray-800 h-184 ">
      <div>.</div>
      <div
        className="flex flex-col mx-20 mt-10 border-8 h-150 "
        style={backgroundStyle}
      >
        <div className="flex flex-row mt-50 ml-20">
          <img
            className="h-88 cursor-pointer"
            src="/Image/door1.jpg"
            onClick={() => router.push("/Room/1")}
          />
          <img
            className="h-88 ml-60 cursor-pointer"
            src="/Image/door1.jpg"
            onClick={() => router.push("/Room/2")}
          />
          <img
            className="h-88 ml-55 cursor-pointer"
            src="/Image/door1.jpg"
            onClick={() => router.push("/Room/3")}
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
