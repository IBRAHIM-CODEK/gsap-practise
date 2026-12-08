import { useRef } from "react";
import { gsap, useGSAP, SplitText } from "../lib/gsapRegistered";

export default function SplitTextReveal() {
  const container = useRef(null);

  useGSAP(
    () => {
      SplitText.create(".content", {
        type: "words, chars",
        mask: "words",
        autoSplit: true,
        onSplit(self) {
          return gsap.fromTo(
            self.chars,
            { yPercent: 100, rotationZ: 90, scale: 0.5 },
            {
              yPercent: 0,
              rotationZ: 0,
              scale: 1,
              ease: "back.out",
              stagger: { amount: 0.05 },
              scrollTrigger: {
                trigger: ".content-container",
                start: "top 50%",
                end: "bottom bottom",
                markers: true,
                scrub: 1,
              },
            },
          );
        },
      });
    },
    { scope: container },
  );

  return (
    <section ref={container}>
      <div className="bg-gray-500 w-full h-screen" />
      <div className="content-container w-full h-screen bg-gray-950 flex flex-col items-center justify-center gap-5">
        <h1 className="content text-7xl text-white">GSAP's split text reveal</h1>
        <h1 className="content text-2xl text-white">GSAP's split text reveal</h1>
        <h1 className="content text-2xl text-white">GSAP's split text reveal</h1>
      </div>
      <div className="bg-gray-500 w-full h-screen" />
    </section>
  );
}
