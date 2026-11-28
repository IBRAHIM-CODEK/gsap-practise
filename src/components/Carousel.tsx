import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";

gsap.registerPlugin(useGSAP);

const items = Array.from({ length: 10 });

const Carousel = () => {
  const container = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.to(track.current, {
        xPercent: -50, // exactly one copy (the track holds two)
        duration: 20, // bigger number = slower
        ease: "none",
        repeat: -1,
      });
    },
    { scope: container },
  );

  return (
    <div
      ref={container}
      className="bg-gray-900 overflow-hidden flex flex-col items-center justify-center h-screen w-screen border-5 border-yellow-500"
    >
      <div ref={track} className="flex w-max self-start">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex gap-10 pr-10" aria-hidden={copy === 1}>
            {items.map((_, i) => (
              <div key={i} className="w-60 h-100 bg-red-800 shrink-0 rounded-2xl shadow-lg" />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Carousel;
