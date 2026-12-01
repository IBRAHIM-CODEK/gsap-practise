import { gsap, useGSAP } from "../lib/gsapRegistered";

const PageLoader = ({ setHiderLoader }: any) => {
  useGSAP(() => {
    const tl = gsap.timeline();
    tl.to(".text", {
      ease: "power2.inOut",
      opacity: 0,
      duration: 1,
      delay: 1,
    });
    tl.to(".loader", {
      scaleY: 0,
      transformOrigin: "top center",
      duration: 1,
      ease: "power2.inOut",
      onComplete: () => setHiderLoader(true),
    });
  });
  return (
    <div className="loader w-screen h-screen primary-orange flex items-center justify-center">
      <div className=" flex gap-4 items-center text">
        <div className="h-16 w-16 rounded-full animate-bounce bg-white"></div>
        <h1 className="font-Bitcount text-2xl text-white animate-bounce">Orange</h1>
      </div>
    </div>
  );
};

export default PageLoader;
