import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { SplitText } from "gsap/all";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef } from "react";

gsap.registerPlugin(useGSAP, SplitText);

const CarouselButtons = () => {
  const Viewport = useRef(null);
  const Track = useRef(null);
  const items = Array.from({ length: 12 });

  const slide = (dir) => {
    const card = Track.current.children[0].offsetWidth;
    const gap = parseFloat(getComputedStyle(Track.current).columnGap) || 0;
    const step = card + gap;

    gsap.to(Track.current, {
      x: `+=${dir * step}`,
      ease: "power2.out",
      duration: 0.5,
    });
  };

  useGSAP(() => {
    const heading = SplitText.create(".heading", {
      type: "words",
      mask: "words",
      wordsClass: "bg-linear-to-b from-red-300 to-red-400 bg-clip-text text-transparent",
    });
    const subHeading = SplitText.create(".subHeading", {
      type: "words",
      mask: "words",
      wordsClass: "bg-linear-to-b from-red-300 to-red-400 bg-clip-text text-transparent",
    });
    gsap.from(heading.words, {
      yPercent: 120,
      rotate: 6,
      transformOrigin: "left bottom",
      ease: "power3.out",
      duration: 0.9,
      stagger: 0.08,
    });
    gsap.from(subHeading.words, {
      yPercent: 120,
      delay: 0.5,
      rotate: 6,
      transformOrigin: "left bottom",
      ease: "power3.out",
      duration: 0.9,
      stagger: 0.08,
    });
  });

  return (
    <div className="w-screen h-screen bg-red-100 ">
      <header className="px-4 py-2 w-full">
        <nav className="w-full flex items-center justify-between">
          <ul className="text-sm font-bold text-transparent bg-linear-to-r from-red-300 to-red-400 bg-clip-text flex items-center gap-5">
            <li>Home</li>
            <li>About</li>
            <li>Terms And Conditions</li>
          </ul>
          <button className="leading-[1.4] cursor-pointer outline-none bg-linear-60 from-red-200 to-red-300 rounded-full p-4 text-red-600 font-bold hover:bg-linear-60 hover:from-red-300 hover:to-red-400 transition ease-in-out duration-200">
            Signup
          </button>
        </nav>
      </header>
      <main className="flex flex-col items-center justify-center mt-10">
        <section className="mb-10">
          <h1 className="heading text-[5rem] font-bold ">You are always Welcome here!</h1>
          <h2 className="subHeading text-[3rem] font-bold ">Stay and Learn!</h2>
        </section>
        <div className="flex items-center justify-around gap-10">
          <button
            className="cursor-pointer outline-none bg-linear-60 from-red-200 to-red-300 rounded-full p-4"
            onClick={() => slide(1)}
          >
            <ChevronLeft className="text-red-800" />
          </button>
          <button
            className="cursor-pointer outline-none bg-linear-60 from-red-200 to-red-300 rounded-full p-4"
            onClick={() => slide(-1)}
          >
            <ChevronRight className="text-red-800" />
          </button>
        </div>

        <div ref={Viewport} className="viewport overflow-hidden p-10">
          <div ref={Track} className="track flex gap-10">
            {items.map((_, i) => (
              <div
                key={i}
                className="card bg-linear-to-b from-red-200 to-red-300 w-200 h-80 rounded-2xl shadow-lg shrink-0 flex items-center justify-center text-red-400 text-5xl font-bold"
              >
                {i + 1}
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default CarouselButtons;
