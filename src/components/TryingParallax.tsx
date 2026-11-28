import gsap from "gsap";
import { ScrollTrigger, ScrollSmoother, SplitText } from "gsap/all";
import { useGSAP } from "@gsap/react";
import { ArrowUp } from "lucide-react";

gsap.registerPlugin(ScrollTrigger, ScrollSmoother, SplitText, useGSAP);

const TryingParallax = () => {
  useGSAP(() => {
    const splitText = SplitText.create(".heading", {
      type: "words",
      mask: "words",
      wordsClass: "bg-linear-to-b from-[#0a487b] to-[#1468bc] text-transparent bg-clip-text",
    });
    ScrollSmoother.create({
      wrapper: "#smooth-wrapper",
      content: "#smooth-content",
      smooth: 1,
      effects: true,
    });
    gsap.fromTo(
      ".arrowUp",
      {
        y: -10,
      },
      {
        y: 0,
        duration: 1,
        ease: "power1.inOut",
        repeat: -1,
        yoyo: true,
      },
    );
    gsap.from(splitText.words, {
      yPercent: "100",
      ease: "power2.inOut",
      stagger: 0.1,
    });
  });

  return (
    <div id="smooth-wrapper" className="bg-blue-50">
      {/* ONLY ONE #smooth-content container */}
      <div id="smooth-content">
        {/* Section 1 */}
        <div className="h-[100vh] flex items-center justify-center">
          <div className="flex flex-col gap-10">
            <h1 className="heading text-7xl font-bold">Abstract Image Blue Orange</h1>
            <div className="h-100 w-400 overflow-hidden relative rounded-2xl">
              <img
                data-speed="auto"
                src="./img-1.png"
                alt="img 1"
                className="w-full h-[140%] object-cover"
              />
            </div>
          </div>
        </div>

        {/* Section 2 (gives the page height so you can scroll) */}
        <div className="h-[100vh] flex flex-col gap-10 items-center justify-center">
          <ArrowUp className="arrowUp"></ArrowUp>
          <p>Scroll back up to see the parallax</p>
        </div>
      </div>
    </div>
  );
};

export default TryingParallax;
