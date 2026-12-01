import { useRef } from "react";
import { useGSAP, gsap } from "../lib/gsapRegistered";

const images = ["./img-5.jpg", "./img-4.png", "./img-3.jpg"];

type Active = {
  el: HTMLImageElement;
  originX: number; // where the image sits in the layout (viewport coords)
  originY: number;
  xTo: gsap.QuickToFunc;
  yTo: gsap.QuickToFunc;
};

const MouseTrackingAnimation = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const active = useRef<Active | null>(null);

  const { contextSafe } = useGSAP({ scope: containerRef });

  const release = () => {
    if (!active.current) return;
    const { el } = active.current;
    gsap.to(el, {
      x: 0,
      y: 0,
      duration: 0.5,
      ease: "power3.out",
      onComplete: () => gsap.set(el, { zIndex: "auto" }),
    });
    active.current = null;
  };

  const handleClick = contextSafe((e: React.MouseEvent<HTMLImageElement>) => {
    const el = e.currentTarget;
    const wasActive = active.current?.el === el;

    release();
    if (wasActive) return; // second click just drops it

    gsap.killTweensOf(el);

    // Layout center = current visual center minus any transform already applied
    const rect = el.getBoundingClientRect();
    const originX = rect.left + rect.width / 2 - (gsap.getProperty(el, "x") as number);
    const originY = rect.top + rect.height / 2 - (gsap.getProperty(el, "y") as number);

    gsap.set(el, { zIndex: 10 });

    const xTo = gsap.quickTo(el, "x", { duration: 0.5, ease: "power3" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.5, ease: "power3" });
    active.current = { el, originX, originY, xTo, yTo };

    xTo(e.clientX - originX);
    yTo(e.clientY - originY);
  });

  const handleMouseMove = (e: React.MouseEvent) => {
    const a = active.current;
    if (!a) return;
    a.xTo(e.clientX - a.originX);
    a.yTo(e.clientY - a.originY);
  };

  return (
    <div
      ref={containerRef}
      className="w-screen h-screen bg-blue-50 flex items-center justify-center gap-10"
      onMouseMove={handleMouseMove}
    >
      {images.map((src) => (
        <img
          key={src}
          src={src}
          className="relative w-50 rounded-2xl cursor-pointer"
          onClick={handleClick}
        />
      ))}
    </div>
  );
};

export default MouseTrackingAnimation;
