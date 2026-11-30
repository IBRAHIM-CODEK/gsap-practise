import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef, useState } from "react";

gsap.registerPlugin(useGSAP);

const ButtonReveal = () => {
  const tweenRef = useRef(null);
  const [animationBtnClick, setAnimationBtnClick] = useState(false);
  const handleClick = () => {
    setAnimationBtnClick((p) => !p);
    if (animationBtnClick) {
      tweenRef.current.play();
    } else {
      tweenRef.current.reverse();
    }
  };
  useGSAP(() => {
    tweenRef.current = gsap.fromTo(
      ".target",
      { scaleY: 0, transformOrigin: "bottom center" },
      { scaleY: 1, ease: "power2.inOut", duration: 1, paused: true },
    );
  });
  return (
    <div className="relative flex items-center justify-center">
      <button
        onClick={handleClick}
        className="text-2xl absolute inset-10 bg-linear-to-b from-gray-800 to-gray-900 text-white rounded-full px-8 py-4 z-100 w-50 h-20 cursor-pointer"
      >
        [Click me]
      </button>
      <h1 className="text-transparent bg-clip-text text-4xl">
        Hi, This is the test that has text transparent and bg clip text
      </h1>
      <div className="absolute inset-0 target w-screen h-screen bg-linear-60 from-orange-400 via-orange-500 via-orange-200 to-orange-300"></div>
    </div>
  );
};

export default ButtonReveal;
