import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { SplitText } from "gsap/all";
import { Menu, X } from "lucide-react";
import { useRef, useState } from "react";

gsap.registerPlugin(useGSAP, SplitText);

const OrangeHeader = () => {
  const container = useRef(null);
  const tl = useRef(null);
  const [isOpen, setIsOpen] = useState(false);

  const handleClick = () => {
    const next = !isOpen;
    setIsOpen(next);

    if (next) {
      tl.current.play();
    } else {
      tl.current.reverse();
    }
  };

  useGSAP(
    () => {
      const splitLinks = SplitText.create(".link", {
        type: "words",
        mask: "words",
      });

      tl.current = gsap
        .timeline({ paused: true })
        .fromTo(
          ".dropshadow",
          { scaleX: 0, opacity: 0, transformOrigin: "right center" },
          { scaleX: 1, opacity: 0.8, ease: "power2.inOut", duration: 0.8 },
        )
        .fromTo(
          ".target",
          { scaleX: 0, transformOrigin: "right center" },
          { scaleX: 1, ease: "power2.inOut", duration: 0.8 },
          "<",
        )
        .fromTo(
          splitLinks.words,
          { yPercent: 140 },
          { delay: -0.2, yPercent: 0, duration: 0.5, ease: "power2.inOut" },
        );
    },
    { scope: container },
  );

  return (
    <div ref={container} className="relative flex items-center justify-center">
      <header className="flex item-center justify-start p-4 w-full z-[100]">
        <div className="flex gap-2 items-center">
          <div className="h-16 w-16 rounded-full btn-primary"></div>
          <h1 className="font-Bitcount text-2xl btn-primary text-transparent bg-clip-text">
            Orange
          </h1>
        </div>
        <button
          onClick={handleClick}
          className="text-2xl absolute top-5 right-5 btn-primary rounded-full px-4 py-4 z-100 w-fit h-fit cursor-pointer flex items-center justify-center"
        >
          {isOpen ? <X /> : <Menu />}
        </button>
        <div className="dropshadow w-screen h-screen absolute inset-0 bg-orange-50"></div>

        <div className="absolute top-0 right-0 target w-[30%] h-screen bg-linear-60 from-orange-400 via-orange-500 to-orange-300 outline-none text-white flex items-center justify-center">
          <ul className="font-Bitcount text-5xl text-white flex gap-10 flex-col ">
            <li>
              <a className="link" href="#signup">
                Signup
              </a>
            </li>
            <li>
              <a className="link" href="#about">
                About
              </a>
            </li>
            <li>
              <a className="link" href="#contact">
                Contact
              </a>
            </li>
            <li>
              <a className="link" href="#privacy">
                Privacy
              </a>
            </li>
          </ul>
        </div>
      </header>
    </div>
  );
};

export default OrangeHeader;
