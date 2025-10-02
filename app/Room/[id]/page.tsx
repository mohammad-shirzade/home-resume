"use client";
  
import { useRouter, useParams } from "next/navigation";
  
export default function Room() {
  const router = useRouter();
  const { id }: any = useParams();
  
  const rooms: any = {
    "1": { image: "/Image/room-1.png" },
    "2": { image: "/Image/room-2.png" },
    "3": { image: "/Image/room-3.png" },
  };
  
  const room = rooms[id];
  
  return (
    <div className="bg-gray-800 h-184 ">
      <div>.</div>
      <div className="flex flex-col mx-20 mt-10 border-8 h-150 ">
        <img src={room.image} className="h-180" />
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
