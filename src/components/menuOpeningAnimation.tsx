import { useRef, useState } from "react";
import { useGSAP, gsap } from "../lib/gsapRegistered";
import { Menu, X } from "lucide-react";

const MenuOpeningAnimation = () => {
  const links = ["Home", "About", "Contacts"];
  const [open, setOpen] = useState(false);
  const tweenref = useRef(null);
  const { contextSafe } = useGSAP();
  const handleClick = contextSafe(() => {
    setOpen(true);
    tweenref.current = gsap
      .timeline({ defaults: { duration: 1, ease: "back.out" } })
      .to(".btn", {
        width: 1000,
        transformOrigin: "left center",
      })
      .fromTo(
        ".modal",
        {
          y: -10,
          transformOrigin: "top center",
        },
        {
          y: 0,
          opacity: 1,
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
        className="btn cursor-pointer rounded-full p-4 text-xl text-center flex items-center justify-center font-bold bg-green-500 outline-none"
      >
        {!open ? <Menu /> : <X />}
      </button>
      <div className="w-[1000px] h-fit bg-green-500 opacity-0 modal rounded-2xl flex flex-col p-4 items-center gap-2">
        {links.map((link) => (
          <>
            <p className="text-2xl modal-text">{link}</p>
            <hr className="w-full h-1 opacity-50 modal-text" />
          </>
        ))}
      </div>
    </div>
  );
};

export default MenuOpeningAnimation;
