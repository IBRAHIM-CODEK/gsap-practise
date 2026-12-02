import { useRef } from "react";
import { gsap, useGSAP, SplitText } from "../lib/gsapRegistered";

const GSAPButtonRevealAnimation = () => {
  const btnRef = useRef<HTMLButtonElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  useGSAP(
    () => {
      const top = SplitText.create(".label-top", { type: "chars", mask: "chars" });
      const bottom = SplitText.create(".label-bottom", { type: "chars", mask: "chars" });

      gsap.set(bottom.chars, { yPercent: 100 });

      tlRef.current = gsap
        .timeline({
          paused: true,
          defaults: { duration: 0.4, ease: "power2.inOut", stagger: 0.02 },
        })
        .to(top.chars, { yPercent: -100 })
        .to(bottom.chars, { yPercent: 0 }, "<");
    },
    { scope: btnRef },
  );

  return (
    <div className="w-screen h-screen bg-gray-950 flex items-center justify-center">
      <button
        ref={btnRef}
        onMouseEnter={() => tlRef.current?.play()}
        onMouseLeave={() => tlRef.current?.reverse()}
        className="relative font-Bitcount font-bold text-2xl border border-dashed border-white text-white cursor-pointer p-2"
      >
        <span className="label-top block">Hover me</span>
        <span aria-hidden="true" className="label-bottom absolute inset-0 top-2">
          Hover me
        </span>
      </button>
    </div>
  );
};

export default GSAPButtonRevealAnimation;
