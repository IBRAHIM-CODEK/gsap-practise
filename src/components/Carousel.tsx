import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";

gsap.registerPlugin(useGSAP);

const items = Array.from({ length: 4 });

const Carousel = () => {
  const container = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.to(track.current, {
        xPercent: -50, // exactly one copy (the track holds two)
        duration: 50, // bigger number = slower
        ease: "none",
        repeat: -1,
      });
    },
    { scope: container },
  );

  return (
    <div ref={container} className="overflow-hidden w-screen mt-20">
      <h2 className="text-2xl text-center opacity-50 text-primary-orange font-Bitcount mb-10">
        Trusted By
      </h2>
      <div ref={track} className="flex w-max self-start">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex gap-10 pr-10" aria-hidden={copy === 1}>
            {items.map((_, i) => (
              <div
                key={i}
                className="w-60 h-20 primary-orange shrink-0 rounded-2xl shadow-lg opacity-40"
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Carousel;
