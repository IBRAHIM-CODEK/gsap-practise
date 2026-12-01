import { useRef } from "react";
import { useGSAP, gsap } from "../lib/gsapRegistered";

const easeOptions = [
  "none",
  "power1.out",
  "power1.in",
  "power1.inOut",
  "power2.out",
  "power2.in",
  "power2.inOut",
  "power3.out",
  "power3.in",
  "power3.inOut",
  "power4.out",
  "power4.in",
  "power4.inOut",
  "sine.out",
  "circ.out",
  "expo.out",
  "back.out",
  "elastic.out",
  "steps(5)",
];

const colors = Array.from({ length: easeOptions.length }, (_, index) => {
  const hue = Math.round((index * 360) / easeOptions.length);
  return `hsl(${hue}, 70%, 50%)`;
});

const EaseShowCase = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.utils.toArray<HTMLElement>(".circle").forEach((circle, index) => {
        gsap.to(circle, {
          y: 200,
          ease: easeOptions[index],
          duration: 1.5,
          repeat: -1,
          yoyo: true,
          repeatDelay: 0.3,
        });
      });
    },
    { scope: containerRef },
  );

  return (
    <div
      ref={containerRef}
      className="w-full min-h-screen flex flex-wrap items-start justify-center gap-8 p-10"
    >
      {easeOptions.map((ease, index) => (
        <div key={ease} className="flex flex-col items-center gap-3 w-20">
          <span className="text-xs text-center text-gray-600 h-8">{ease}</span>
          <div
            className="circle w-10 h-10 rounded-full"
            style={{ backgroundColor: colors[index] }}
          />
        </div>
      ))}
    </div>
  );
};

export default EaseShowCase;
