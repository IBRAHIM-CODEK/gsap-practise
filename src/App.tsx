import { useEffect, useState } from "react";
import Carousel from "./components/Carousel";
import OrangeHeader from "./components/orangeHeader";
import OrangeHero from "./components/OrangeHero";
import PageLoader from "./components/PageLoader";
import { ScrollSmoother, ScrollTrigger } from "gsap/all";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import Features from "./components/Features";

gsap.registerPlugin(useGSAP, ScrollTrigger, ScrollSmoother);
function App() {
  useGSAP(() => {
    ScrollSmoother.create({
      wrapper: "#data-wrapper",
      content: "#data-content",
      smooth: 1,
      effects: true,
    });
  });
  const [hiderLoader, setHiderLoader] = useState(false);

  return (
    <div id="data-wrapper">
      <div id="data-content">
        <div>
          {!hiderLoader ? (
            <PageLoader setHiderLoader={setHiderLoader} />
          ) : (
            <>
              <OrangeHeader />
              <OrangeHero />
              <Carousel />
              <Features />
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
