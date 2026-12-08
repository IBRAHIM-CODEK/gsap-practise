import { gsap, useGSAP } from "../lib/gsapRegistered";
import { useRef, useState } from "react";

const RandomizedDependency = () => {
  const [randomizedValue, setRandomizedValue] = useState(0);
  const containerRef = useRef(null);
  const isFirstRender = useRef(true);

  useGSAP(
    () => {
      if (isFirstRender.current) {
        isFirstRender.current = false;
        return;
      }

      gsap.to(".box", {
        x: randomizedValue,
        duration: 2,
        ease: "back.out",
      });
    },
    { dependencies: [randomizedValue], scope: containerRef },
  );

  const handleClick = () => {
    const random = Math.random() * 500 - 100;
    setRandomizedValue(random);
  };

  return (
    <div
      ref={containerRef}
      className="w-screen h-screen bg-gray-950 flex flex-col items-center justify-center gap-10"
    >
      <button onClick={handleClick} className="btn-primary text-black font-sans">
        Randomize
      </button>
      <div className="box w-45 h-45 primary-orange rounded-2xl flex items-center justify-center text-2xl">
        {randomizedValue.toFixed(2)}
      </div>
    </div>
  );
};

export default RandomizedDependency;
