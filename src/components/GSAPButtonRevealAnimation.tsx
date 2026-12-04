import { useRef } from "react";
import { gsap, useGSAP, SplitText } from "../lib/gsapRegistered";
import { useNavigate } from "react-router";

const GSAPButtonRevealAnimation = ({ label, path = "", onClick = null }: any) => {
  const btnRef = useRef<HTMLButtonElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const navigate = useNavigate();
  const handleClick = () => {
    navigate(path);
  };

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
    <button
      ref={btnRef}
      onClick={onClick ? onClick : handleClick}
      onMouseEnter={() => tlRef.current?.play()}
      onMouseLeave={() => tlRef.current?.reverse()}
      className="relative font-Bitcount font-bold text-2xl border border-dashed border-white text-white cursor-pointer p-2"
    >
      <span className="label-top block">{label}</span>
      <span aria-hidden="true" className="label-bottom absolute inset-0 top-2">
        {label}
      </span>
    </button>
  );
};

export default GSAPButtonRevealAnimation;
