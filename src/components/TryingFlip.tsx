import gsap from "gsap";
import { Flip } from "gsap/all";
import React from "react";

const TryingFlip = () => {
  gsap.registerPlugin(Flip);
  return <div></div>;
};

export default TryingFlip;
