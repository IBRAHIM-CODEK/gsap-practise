import { useRef, useState } from "react";
import { useGSAP, gsap, SplitText } from "../lib/gsapRegistered";
import { Menu, X } from "lucide-react";

const MenuOpeningAnimation = () => {
  const links = ["Home", "About", "Contacts"];
  const [open, setOpen] = useState(false);
  const tweenref = useRef(null);
  const charsTween = useRef(null);
  useGSAP(() => {
    charsTween.current = SplitText.create(".modal-text", {
      type: "chars",
      mask: "chars",
    });
  });
  const { contextSafe } = useGSAP();
  const handleClick = contextSafe(() => {
    setOpen(true);
    tweenref.current = gsap
      .timeline({ defaults: { duration: 1, ease: "power4.inOut" } })
      .to(".btn", {
        width: 1000,
        transformOrigin: "left center",
      })
      .fromTo(
        ".modal",
        {
          y: -10,
          transformOrigin: "top center",
          scaleY: 0,
        },
        {
          y: 0,
          opacity: 1,
          delay: 0.1,
          scaleY: 1,
        },
        "<",
      )
      .fromTo(
        ".modal-text",
        {
          y: -10,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          stagger: 0.2,
        },
        "<",
      )
      .fromTo(
        charsTween.current.chars,
        {
          yPercent: 100,
        },
        {
          yPercent: 0,
          stagger: 0.02,
        },
        "-=1",
      )
      .fromTo(
        ".divider",
        {
          scaleX: 0,
        },
        {
          scaleX: 1,
        },
        "<",
      );
  });

  return (
    <div className="w-screen h-screen bg-gray-950 flex flex-col items-center justify-start p-2 gap-5">
      <button
        ref={tweenref}
        onClick={
          !open
            ? handleClick
            : () => {
                setOpen(false);
                tweenref.current.reverse();
              }
        }
        className="btn cursor-pointer rounded-full p-4 text-xl text-center flex items-center justify-center font-bold bg-linear-60 from-pink-400 via-pink-500 to-pink-200 outline-none"
      >
        {!open ? <Menu /> : <X />}
      </button>
      <div className="w-[1000px] h-fit bg-linear-60 from-pink-400 via-pink-500 to-pink-200 opacity-0 modal rounded-2xl flex flex-col p-4 items-center gap-2">
        {links.map((link) => (
          <>
            <p className="text-5xl modal-text font-Bitcount">{link}</p>
            <hr className="w-full h-1 opacity-50 divider" />
          </>
        ))}
      </div>
    </div>
  );
};

export default MenuOpeningAnimation;
