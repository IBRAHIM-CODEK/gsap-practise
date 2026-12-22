import { createBrowserRouter } from "react-router";

export const router = createBrowserRouter([
  {
    path: "/",
    lazy: () => import("../App").then((m) => ({ Component: m.default })),
  },
  {
    path: "/menu-btn-animation",
    lazy: () => import("./menuOpeningAnimation").then((m) => ({ Component: m.default })),
  },
  {
    path: "/ease-showcase",
    lazy: () => import("./easeShowCase").then((m) => ({ Component: m.default })),
  },
  {
    path: "/credits-split",
    lazy: () => import("./CreditsSplitText").then((m) => ({ Component: m.default })),
  },
  {
    path: "/smooth-scrollTrigger",
    lazy: () => import("./SmoothScrollTrigger").then((m) => ({ Component: m.default })),
  },
  {
    path: "/features",
    lazy: () => import("./Features").then((m) => ({ Component: m.default })),
  },
  {
    path: "/orange",
    lazy: () => import("./Orange").then((m) => ({ Component: m.default })),
  },
  {
    path: "/animated-progressbar",
    lazy: () => import("./AnimatedProgressBar").then((m) => ({ Component: m.default })),
  },
  {
    path: "/scroll-snap",
    lazy: () => import("./ScrollSnap").then((m) => ({ Component: m.default })),
  },
  {
    path: "/horizontal-pin",
    lazy: () => import("./HorizontalPinSplitText").then((m) => ({ Component: m.default })),
  },
  {
    path: "/gsap-timeline",
    lazy: () => import("./GSAPTimeline").then((m) => ({ Component: m.default })),
  },
  {
    path: "/card",
    lazy: () => import("./Card").then((m) => ({ Component: m.default })),
  },
  {
    path: "/fixed-button-reveal",
    lazy: () => import("./fixedButtonAnimation").then((m) => ({ Component: m.default })),
  },
  {
    path: "/split-text-reveal",
    lazy: () => import("./SplitTextReveal").then((m) => ({ Component: m.default })),
  },
  {
    path: "/continuous-text-reveal",
    lazy: () =>
      import("./RecreatingTheContinousTextAnimation").then((m) => ({ Component: m.default })),
  },
  {
    path: "/ball-bouncing-animation",
    lazy: () => import("./BallBouncingAnimation").then((m) => ({ Component: m.default })),
  },
  {
    path: "/randomized-dependency",
    lazy: () => import("./RandomizedDependency").then((m) => ({ Component: m.default })),
  },
  {
    path: "/testing-hooks",
    lazy: () => import("./TestingHooks").then((m) => ({ Component: m.default })),
  },
  {
    path: "*",
    lazy: () => import("./NotFound").then((m) => ({ Component: m.default })),
  },
]);
