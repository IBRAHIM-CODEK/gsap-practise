import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollSmoother, ScrollTrigger } from "gsap/all";

gsap.registerPlugin(useGSAP, ScrollSmoother, ScrollTrigger);

const CloudsBackground = () => {
  useGSAP(() => {
    ScrollSmoother.create({
      content: "#smooth-content",
      wrapper: "#smooth-wrapper",
      effects: true,
    });
  });

  return (
    <div id="smooth-wrapper">
      <div id="smooth-content" className="bg-blue-100">
        <div className="w-screen h-screen"></div>

        <div className="w-[80%] mx-auto h-screen relative overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center">
            <img
              data-speed="auto"
              src="/img-4.png"
              alt="clouds"
              className="object-contain object-center rounded-2xl w-[120%] h-[120%] max-w-none"
            />
          </div>
          <h1 className="text-[10rem] font-black absolute inset-0 flex items-center justify-center text-white">
            Abstract
          </h1>
        </div>

        <div className="w-[80%] mx-auto h-screen relative overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center">
            <img
              data-speed="auto"
              src="/img-1.png"
              alt="clouds"
              className="object-contain object-center rounded-2xl w-[120%] h-[120%] max-w-none"
            />
          </div>
          <h1 className="text-[10rem] font-black absolute inset-0 flex items-center justify-center text-white">
            Abstract
          </h1>
        </div>
        <div className="w-[80%] mx-auto h-screen relative overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center ">
            <img
              data-speed="auto"
              src="/img-2.jpg"
              alt="clouds"
              className="object-contain object-center rounded-2xl w-[120%] h-[120%] max-w-none"
            />
          </div>
          <h1 className="text-[10rem] font-black absolute inset-0 flex items-center justify-center text-white">
            Abstract
          </h1>
        </div>
      </div>
    </div>
  );
};

export default CloudsBackground;
