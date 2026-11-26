import gsap from "gsap";
import Img1 from "../../public/img-1.jpg";
import Img2 from "../../public/img-2.jpg";
import Img3 from "../../public/img-3.jpg";
import Img4 from "../../public/img-4.png";
import Img5 from "../../public/img-5.jpg";
import Img6 from "../../public/img-6.jpg";
import { useGSAP } from "@gsap/react";
import { createRef, Fragment, useRef } from "react";
import { Flip } from "gsap/all";

const ImageHoverAnimation = () => {
  gsap.registerPlugin(useGSAP, Flip);

  const refs = useRef(Array.from({ length: 6 }, () => createRef()));
  const imageContainerRef = useRef(null);

  const numberOfColumnsClass = [
    "group",
    " w-screen",
    " h-screen",
    " grid",
    " grid-cols-4",
    " p-10",
    " align-middle",
    "items-center",
    " justify-items-center",
  ];

  const images = [
    { src: Img1, alt: "img1", cls: "img1", ref: refs?.current[0] },
    { src: Img2, alt: "img2", cls: "img2", ref: refs?.current[1] },
    { src: Img3, alt: "img3", cls: "img3", ref: refs?.current[2] },
    { src: Img4, alt: "img4", cls: "img4", ref: refs?.current[3] },
    { src: Img5, alt: "img5", cls: "img5", ref: refs?.current[4] },
    { src: Img6, alt: "img6", cls: "img6", ref: refs?.current[5] },
  ];

  const { contextSafe } = useGSAP(
    () => {
      images.forEach((image) => {
        image.ref.current = gsap.to(`.${image.cls}`, {
          scale: 1.5,
          ease: "power2.inOut",
          paused: true,
        });
      });
    },
    { scope: imageContainerRef },
  );

  const handleClick = contextSafe(() => {
    const intialState = Flip.getState(".flip-item");
    imageContainerRef.current.classList.toggle("grid-cols-3");
    imageContainerRef.current.classList.toggle("grid-cols-6");
    Flip.from(intialState, {
      duration: 1,
      ease: "power1.inOut",
      absolute: true,
    });
  });

  return (
    <div className="">
      <button
        onClick={handleClick}
        className="mx-120 mt-10 border-2 black rounded-full text-2xl bg-none px-6 py-4 cursor-pointer hover:bg-black hover:text-white transition duration-500 ease-in-out active:bg-gray-800"
      >
        Change number of columns
      </button>
      <div
        ref={imageContainerRef}
        className="group w-screen h-screen grid grid-cols-3 p-10 align-middle items-center justify-items-center"
      >
        {images.map((img) => {
          return (
            <img
              key={img.alt}
              onMouseEnter={() => img.ref.current.play()}
              onMouseLeave={() => img.ref.current.reverse()}
              src={img.src}
              alt={img.alt}
              className={`${img.cls} h-40 w-40 object-center object-contain rounded-2xl flip-item`}
            />
          );
        })}
      </div>
    </div>
  );
};

export default ImageHoverAnimation;
