import { gsap, useGSAP, ScrollTrigger } from "../lib/gsapRegistered";
const Features = () => {
  useGSAP(() => {
    ScrollTrigger.create({ trigger: ".reveal" });
  });
  return (
    <div className="mx-auto max-w-7xl">
      <section className="flex gap-20 mt-50">
        <div className="flex-2 text-justify">
          <h1 className="reveal text-5xl text-primary-orange font-Bitcount">Auto Parking</h1>
          <p className="reveal text-2xl font-Bitcount mt-10">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Labore, quasi perferendis.
            Illum perferendis mollitia iure, dolorem, cupiditate quibusdam aliquid voluptate laborum
            nam adipisci maiores? Assumenda ipsa dicta tempora aperiam fugit. Lorem ipsum dolor sit
            amet, consectetur adipisicing elit. Totam doloremque, neque eos quia libero eum repellat
            quae tenetur quas rem in. Fugit voluptate aliquam unde dolorum laborum voluptatum saepe
            facere.
          </p>
        </div>
        <div className="w-120 h-150">
          <img
            src="./orange-2.jpg"
            alt="orange"
            className="rounded-2xl object-center object-cover w-[140%] h-full"
          />
        </div>
      </section>
    </div>
  );
};

export default Features;
