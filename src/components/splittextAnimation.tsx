import { useGSAP, gsap, SplitText } from "../lib/gsapRegistered";

const SplittextAnimation = () => {
  useGSAP(() => {
    const text = SplitText.create(".text", { type: "chars", mask: "chars" });
    gsap.set(text.chars, { yPercent: 100 });
    gsap.to(text.chars, {
      yPercent: -200,
      stagger: 0.05,
      ease: "none",
      repeat: -1,
      transformOrigin: "50% 50%",
    });
  });
  return (
    <div className="h-screen w-screen bg-gray-950 flex items-center justify-center">
      <div className="text-5xl font-bold text-white">
        <p className="text">Split Text</p>
        <p className="text">Split Text</p>
        <p className="text">Split Text</p>
      </div>
    </div>
  );
};

export default SplittextAnimation;
