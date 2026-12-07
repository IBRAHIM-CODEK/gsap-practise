import { useRef } from "react";
import { gsap, useGSAP } from "../lib/gsapRegistered";
import { LogIn, Menu, User } from "lucide-react";

export default function FixedButtonAnimation() {
  const container = useRef(null);
  const tweenRef = useRef<any>(null);
  const open = useRef(false);

  const { contextSafe } = useGSAP(
    () => {
      tweenRef.current = gsap.to(".showOnClick", {
        x: (i) => (i === 0 ? 0 : i === 1 ? -75 : -100),
        y: (i) => (!i ? -100 : i === 1 ? -75 : 0),
        ease: "back.out",
        duration: 0.5,
        stagger: 0.05,
        paused: true,
      });
    },
    { scope: container },
  );

  const handleClick = contextSafe(() => {
    open.current ? tweenRef.current.reverse() : tweenRef.current.play();
    open.current = !open.current;
  });

  const colors = ["red", "purple", "#f59e0b"];

  return (
    <div className="w-screen h-screen bg-gray-950 flex items-end justify-end p-10">
      <div ref={container} className="relative isolate">
        {colors.map((_color, index) => (
          <button
            key={index}
            className="bg-linear-60 from-orange-400 via-orange-500 to-orange-300 showOnClick absolute inset-0 font-Bitcount text-white rounded-full w-15 h-15 flex items-center justify-center shadow-2xl"
            style={{ zIndex: -(index + 1) }}
          >
            {index === 0 ? <LogIn /> : index === 1 ? <Menu /> : <User />}
          </button>
        ))}
        <button onClick={handleClick} className="btn-primary rounded-full w-15 h-15 text-2xl">
          ?
        </button>
      </div>
    </div>
  );
}
