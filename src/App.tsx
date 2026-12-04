import GSAPButtonRevealAnimation from "./components/GSAPButtonRevealAnimation";
import MenuOpeningAnimation from "./components/menuOpeningAnimation";
import SimpleScrollTrigger from "./components/SimpleScrollTrigger";
import SplitTextAnimation from "./components/splittextAnimation";

function App() {
  return (
    <div className="flex items-center justify-center bg-gray-950 w-screen h-screen flex-col gap-10">
      <GSAPButtonRevealAnimation label={"Menu Button Reveal"} path={"/menu-btn-animation"} />
      <GSAPButtonRevealAnimation label={"Ease Showcase"} path={"/ease-showcase"} />
      <GSAPButtonRevealAnimation label={"Credits Split"} path={"/credits-split"} />
      <GSAPButtonRevealAnimation label={"Features"} path={"/features"} />
      <GSAPButtonRevealAnimation label={"Smooth ScrollTrigger"} path={"/smooth-scrollTrigger"} />
    </div>
  );
}

export default App;
