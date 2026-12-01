import { useRef } from "react";
import { ScrollTrigger, useGSAP, gsap, ScrollSmoother } from "../lib/gsapRegistered";

const ScrollSnap = () => {
  const containerRef = useRef(null);

  useGSAP(() => {
    ScrollSmoother.create({
      wrapper: "#data-wrapper",
      content: "#data-content",
      smooth: 1,
      effects: true,
    });
    const screens = gsap.utils.toArray(".screens");
    screens.forEach((screen: any) => {
      ScrollTrigger.create({
        trigger: screen,
        pin: true,
        pinSpacing: false,
        start: "top top",
      });
    });
  });

  return (
    <div id="data-wrapper">
      <div id="data-content">
        {" "}
        <div ref={containerRef}>
          <div className="screens shadow-2xl rounded-t-2xl w-screen h-screen text-7xl font-bold flex flex-col gap-20 items-center justify-center  bg-orange-300">
            <div className="w-[600px] h-[400px] rounded-2xl">
              <img
                data-speed="auto"
                src="./orange-2.jpg"
                alt="image"
                className="w-[140%] rounded-2xl"
              />
            </div>
            <h1 className="text-5xl">Image 1</h1>
          </div>
          <div className="screens shadow-2xl rounded-t-2xl w-screen h-screen text-7xl font-bold flex flex-col gap-20 items-center justify-center  bg-white">
            <div className="w-[600px] h-[400px] rounded-2xl">
              <img
                data-speed="auto"
                src="./img-4.png"
                alt="image"
                className="w-[140%] rounded-2xl"
              />
            </div>
            <h1 className="text-5xl">Image 2</h1>
          </div>
          <div className="screens shadow-2xl rounded-t-2xl w-screen h-screen text-7xl font-bold flex flex-col gap-20 items-center justify-center  bg-blue-300">
            <div className="w-[600px] h-[400px] rounded-2xl">
              <img
                data-speed="auto"
                src="./img-6.jpg"
                alt="image"
                className="w-[140%] rounded-2xl"
              />
            </div>
            <h1 className="text-5xl">Image 3</h1>
          </div>
          <div className="screens shadow-2xl rounded-t-2xl w-screen h-screen text-7xl font-bold flex flex-col gap-20 items-center justify-center  bg-green-300">
            <div className="w-[600px] h-[400px] rounded-2xl">
              <img
                data-speed="auto"
                src="./img-2.jpg"
                alt="image"
                className="w-[140%] rounded-2xl"
              />
            </div>
            <h1 className="text-5xl">Image 4</h1>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScrollSnap;
