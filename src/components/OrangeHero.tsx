import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { SplitText } from "gsap/all";
import { ArrowRight } from "lucide-react";

gsap.registerPlugin(useGSAP, SplitText);

const OrangeHero = () => {
  useGSAP(() => {
    const heading = SplitText.create(".main-heading", {
      type: "words",
      mask: "words",
    });
    gsap.fromTo(
      heading.words,
      {
        yPercent: "140",
      },
      {
        yPercent: 0,
        ease: "power2.inOut",
        duration: 1,
        stagger: 0.1,
      },
    );
    gsap.from(".fade", {
      opacity: 0,
      duration: 1,
      ease: "power2.inOut",
    });
  });
  return (
    <section className="flex justify-center flex-col max-w-7xl mx-auto">
      <main className="flex items-center justify-center text-center p-4  flex-col gap-24">
        <h1 className="main-heading font-Bitcount text-6xl">
          Lorem ipsum dolor, sit amet consectetur adipisicing elit. Sapiente tempora voluptatum,
          deleniti repudiandae.
        </h1>
        <button className="fade btn-primary text-2xl font-bold flex items-center gap-2 group">
          SignUp Now{" "}
          <ArrowRight className="font-Bitcount group-hover:translate-x-1 transition ease-in-out duration-200"></ArrowRight>
        </button>
      </main>
    </section>
  );
};

export default OrangeHero;
