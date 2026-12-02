import { useRef } from "react";
import { useGSAP, gsap } from "../lib/gsapRegistered";

const AnimatedProgressBar = () => {
  const counterRef = useRef(null);
  const toolTip = useRef(null);
  const btnRef = useRef(null);
  const { contextSafe } = useGSAP();
  useGSAP(() => {
    gsap.set(".tooltip", { y: 15, scaleX: 0, opacity: 0 });

    btnRef.current = gsap.to(btnRef.current, {
      scale: 1.1,
      ease: "back.out",
    });

    const counter = { value: 0 };
    const tl = gsap.timeline();
    tl.to(counter, {
      value: 100,
      duration: 3,
      onUpdate: () => {
        if (counterRef.current) {
          counterRef.current.textContent = `${Math.round(counter.value)}%`;
        }
      },
    });
    tl.fromTo(
      ".progress",
      { scaleX: 0 },
      {
        scaleX: 1,
        transformOrigin: "left center",
        duration: 3,
      },
      "<",
    );
  });

  const handleMouseEnter = contextSafe(() => {
    toolTip.current = gsap.to(".tooltip", {
      y: 0,
      scaleX: 1,
      opacity: 1,
      duration: 0.5,
      ease: "back.out",
    });
  });

  return (
    <div className="w-screen h-screen bg-blue-50 flex flex-col items-center justify-center">
      <div className=" flex flex-col gap-2 items-center justify-center">
        <div className="tooltip p-4 bg-white font-Bitcount text-xl rounded-2xl shadow-2xl">
          <p>Tooltip</p>
        </div>
        <div
          onMouseEnter={handleMouseEnter}
          onMouseLeave={() => toolTip.current.reverse()}
          className="flex items-center justify-center w-12 h-12 bg-linear-60 from-pink-400 via-pink-500 to-pink-200 rounded-full shadow-2xl text-xl text-white font-Bitcount cursor-pointer"
        >
          <p>?</p>
        </div>
        <button
          onMouseEnter={() => btnRef.current.play()}
          onMouseLeave={() => btnRef.current.reverse()}
          ref={btnRef}
          className="shadow-2xl bg-linear-to-b from-green-500 via-green-700 to-green-800 p-4 rounded-2xl font-Bitcount text-2xl text-white cursor-pointer"
        >
          Hover Me
        </button>
      </div>
      <div className="flex justify-between items-center w-[80%]">
        <p className="font-Bitcount text-2xl">Progress</p>
        <p className="font-Bitcount text-2xl" ref={counterRef}>
          0%
        </p>
      </div>
      <div className="relative overflow-hidden rounded-full h-2 w-[80%] ">
        <div className="progress absolute inset-0 bg-blue-500" />
      </div>
    </div>
  );
};

export default AnimatedProgressBar;
