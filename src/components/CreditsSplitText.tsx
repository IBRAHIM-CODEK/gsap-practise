import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import React from "react";

const CreditsSplitText = () => {
  gsap.registerPlugin(ScrollTrigger, useGSAP);

  return (
    <div className="flex gap-2">
      <section>
        <h2>Thanks</h2>
      </section>
      <section>
        <h1>Ali</h1>
        <h1>Ali</h1>
        <h1>Ali</h1>
        <h1>Ali</h1>
        <h1>Ali</h1>
        <h1>Ali</h1>
      </section>
    </div>
  );
};

export default CreditsSplitText;
