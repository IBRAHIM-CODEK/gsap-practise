import GSAPButtonRevealAnimation from "./components/GSAPButtonRevealAnimation";

function App() {
  return (
    <div className="flex items-center justify-center bg-gray-950 w-screen h-screen flex-col gap-10">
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
    </div>
  );
}

export default App;
