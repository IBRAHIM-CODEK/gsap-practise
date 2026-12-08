import { useRef } from "react";
import { gsap, useGSAP } from "../lib/gsapRegistered";

const BallBouncingAnimation = () => {
  const container = useRef(null);

  useGSAP(
    () => {
      gsap.to(".ball", {
        keyframes: {
          y: [0, 5, -80, 0],
          ease: "bounce.out",
        },
        duration: 4,
      });
    },
    { scope: container },
  );

  return (
    <div
      ref={container}
      className="w-full h-screen bg-gray-950 flex flex-col items-center justify-center"
    >
      <div className="ball w-10 h-10 bg-orange-500 rounded-full"></div>
    </div>
  );
};

export default BallBouncingAnimation;
