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
    path: "*",
    lazy: () => import("./NotFound").then((m) => ({ Component: m.default })),
  },
]);
