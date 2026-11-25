import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import { ArrowDown } from "lucide-react";
import React, { useRef } from "react";

const CreditsSplitText = () => {
  const containerRef = useRef(null);

  gsap.registerPlugin(ScrollTrigger, useGSAP);

  const colorClasses = [
    "bg-gradient-to-r",
    "from-[#FC466B]",
    "to-[#3F5EFB]",
    "bg-clip-text",
    "text-transparent",
    "scale-108",
    "transition",
    "ease-in-out",
  ];

  useGSAP(() => {
    const headings = gsap.utils.toArray<HTMLElement>(".t");

    headings.forEach((heading) => {
      ScrollTrigger.create({
        trigger: heading,
        scroller: containerRef.current,
        start: "top 60px",
        end: "bottom 60px",
        scrub: 0.5,
        onToggle: (self) => {
          if (self.isActive) {
            heading.classList.add(...colorClasses);
          } else {
            heading.classList.remove(...colorClasses);
          }
        },
      });
    });

    gsap.fromTo(
      ".arrow",
      {
        y: -10,
        yoyo: true,
        repeat: -1,
        ease: "power2.inOut",
        duration: 1,
      },
      {
        y: 10,
        yoyo: true,
        ease: "power2.inOut",
        duration: 1,
        repeat: -1,
      },
    );
  });

  return (
    <>
      <div className="bg-blue-200 flex flex-col gap-10 items-center justify-center w-screen h-screen">
        <h1 className="text-4xl font-black text-white">Scroll Down</h1>
        <ArrowDown className="text-white h-10 w-10 arrow" />
      </div>
      <div ref={containerRef} className="flex gap-2 justify-start overflow-auto p-5 h-100">
        <section className="p-10 sticky self-start top-0">
          <h2 className="text-7xl font-semibold uppercase">Thanks</h2>
        </section>
        <section className="text-9xl pb-60 space-y-10 h-fit font-black">
          <h1 className="t">Ali Hassan</h1>

          <h1 className="t">John Doe</h1>
          <h1 className="t">Hamid Hameed</h1>
          <h1 className="t">Micheal Stewart</h1>
          <h1 className="t">Alan Wong</h1>
          <h1 className="t">Raza Ramzan</h1>
        </section>
      </div>
      <div className="bg-green-200 flex items-center justify-center w-screen h-screen">
        <h1 className="text-4xl text-white font-black">End</h1>
      </div>
    </>
  );
};

export default CreditsSplitText;
