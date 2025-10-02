"use client";
import Hall from "./hall/page";
import kitchen from "./Kitchen/page";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { toggleKitchen } from "./store/lightSlice";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "./store/store";
import Yard from "./yard/page";
function Thelight(props: {
  active: boolean;
  imagelink: string;
  toggle: (id: number) => void;
  id: number;
}) {
  const offImage = "/Image/off-2.png";

  const src = props.active ? props.imagelink : offImage;
  return (
    <div>
      <img
        className="cursor-pointer "
        onClick={() => props.toggle(props.id)}
        src={src}
        width={100}
        height={100}
      />
    </div>
  );
}

function Thestairs() {
  const router = useRouter();
  const handleClick = () => {
    router.push("/hall");
  };
  return (
    <div>
      <img
        className="cursor-pointer h-146"
        onClick={handleClick}
        src="/Image/the stairs.jpg"
      />
    </div>
  );
}

function Thedoor(props: { active: boolean }) {
  const [active, setActive] = useState(false);
  const router = useRouter();
  const handleClick = () => {
    setActive((prev) => !prev);
    router.push("/Kitchen");
  };
  return (
    <div className="">
      <img
        className="cursor-pointer"
        onClick={handleClick}
        src={
          props.active || active
            ? "/Image/door-open.jpg"
            : "/Image/door-close.jpg"
        }
        width={200}
      />
    </div>
  );
}

export default function Home() {
  const [actives, setactives] = useState<number[]>([]);

  const handleClick = () => {
    router.push("/yard");
  };

  const toggle = (id: number) => {
    setactives((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };
  const light = [{ imagelink: "/Image/on-2.png" }];
  const doors = [{ imagelink: "/Image/door-open.jpg" }];
  const router = useRouter();
        
  const Dispatch = useDispatch();
  const kitchenLight = useSelector((state: RootState) => state.light.kitchen);
        
  return (
    <div className="bg-gray-800 h-184 ">
      <div>,</div>
      <div className="flex flex-row mx-20 mt-10 border-8 h-150 bg-teal-700">
        <Thestairs />
        <div className="flex flex-col">
          <div className="ml-100">
            {light.map((light, index) => (
              <Thelight
                id={index}
                active={actives.includes(index)}
                toggle={toggle}
                imagelink={light.imagelink}
              />
            ))}
          </div>
                
          <div className="flex flex-row">
            <div className="mt-70 ml-80">
              <button
                className="bg-amber-100 rounded w-5 cursor-pointer"
                onClick={() => {
                  toggle(0);
                }}
              >
                ||
              </button>
            </div>
            <div className="ml-5 mt-24">
              <Thedoor active={actives.includes(1)} />
            </div>
            <button
              className="ml-10 rounded  mt-4 "
              onClick={() => Dispatch(toggleKitchen())}
            >
              <img
                className="cursor-pointer"
                src={
                  kitchenLight ? "/Image/meter-on.jpg" : "/Image/meter-off.jpg"
                }
                width={50}
                height={50}
              />
            </button>
          </div>
        </div>
      </div>
      <div className="mx-170">
        <img
          onClick={() => handleClick()}
          className="rounded-4xl cursor-pointer"
          src="/Image/back.jpg"
          width={70}
        />
      </div>
    </div>
  );
}
