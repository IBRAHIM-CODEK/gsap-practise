import { gsap, useGSAP, SplitText } from "../lib/gsapRegistered";

const words = ["Fast", "Efficient", "Clean", "Productive"];
export default function ContinuousTextReveal() {
  useGSAP(() => {
    const content = SplitText.create(".content", {
      type: "words",
      mask: "words",
    });

    // Set the starting position below the mask
    gsap.set(content.words, { yPercent: 100 });

    gsap.to(content.words, {
      keyframes: [
        { yPercent: 0, duration: 0.6, ease: "power2.out" },
        { yPercent: 0, duration: 0.6 },
        { yPercent: -100, duration: 0.6, ease: "power2.in" },
      ],
      repeat: -1,
      repeatDelay: 0.5,
      stagger: 2,
    });
  });
  return (
    <div>
      <div className="bg-gray-500 w-screen h-screen flex items-center inset-0 justify-center text-black text-5xl">
        <h1 className="relative">
          Websites are:
          {words.map((word) => {
            return (
              <span key={word} className="content absolute right-[-20]">
                {word}
              </span>
            );
          })}
        </h1>
      </div>
    </div>
  );
}
