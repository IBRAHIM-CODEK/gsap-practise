import GSAPButtonRevealAnimation from "./components/GSAPButtonRevealAnimation";

function App() {
  return (
    <div className="flex items-center justify-center bg-gray-950 flex-col gap-10 p-5">
      <GSAPButtonRevealAnimation label={"Menu Button Reveal"} path={"/menu-btn-animation"} />
      <GSAPButtonRevealAnimation label={"Ease Showcase"} path={"/ease-showcase"} />
      <GSAPButtonRevealAnimation label={"Credits Split"} path={"/credits-split"} />
      <GSAPButtonRevealAnimation label={"Smooth ScrollTrigger"} path={"/smooth-scrollTrigger"} />
      <GSAPButtonRevealAnimation label={"Orange"} path={"/orange"} />
      <GSAPButtonRevealAnimation label={"Animated Progress Bar"} path={"/animated-progressbar"} />
      <GSAPButtonRevealAnimation label={"Scroll Snap"} path={"/scroll-snap"} />
      <GSAPButtonRevealAnimation label={"GSAP Timeline"} path={"/gsap-timeline"} />
      <GSAPButtonRevealAnimation label={"Card"} path={"/card"} />
      <GSAPButtonRevealAnimation label={"Fixed Button Reveal"} path={"/fixed-button-reveal"} />
      <GSAPButtonRevealAnimation label={"Split Text Reveal"} path={"/split-text-reveal"} />
      <GSAPButtonRevealAnimation label={"Randomized Dependency"} path={"/randomized-dependency"} />
      <GSAPButtonRevealAnimation label={"Testing Hooks"} path={"/testing-hooks"} />
      <GSAPButtonRevealAnimation
        label={"Ball Bouncing Animation"}
        path={"/ball-bouncing-animation"}
      />
      <GSAPButtonRevealAnimation
        label={"Continuous Text Reveal"}
        path={"/continuous-text-reveal"}
      />
    </div>
  );
}

export default App;
