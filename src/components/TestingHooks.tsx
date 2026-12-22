import { useBattery, useHover, useIntersectionObserver } from "@uidotdev/usehooks";

const TestingHooks = () => {
  const [hoverRef, isHovering] = useHover();

  // Watches the text inside the box
  const [textRef, textEntry] = useIntersectionObserver({
    threshold: 0,
    root: null,
    rootMargin: "0px",
  });

  // Watches an invisible marker at the top of the page
  const [topRef, topEntry] = useIntersectionObserver();
  const isScrolled = topEntry ? !topEntry.isIntersecting : false;
  const isTextVisible = textEntry?.isIntersecting;

  const { supported, loading, level, charging } = useBattery();
  const batteryText = !supported
    ? "Not supported"
    : loading
      ? "Loading..."
      : `${Math.round((level ?? 0) * 100)}% ${charging ? "(charging)" : "(not charging)"}`;

  return (
    <div className="relative bg-gray-950">
      <div ref={topRef} className="absolute top-0 left-0 h-px w-full" />

      <header
        className={`fixed left-1/2 z-50 flex -translate-x-1/2 items-center justify-between border px-6 py-4 text-white backdrop-blur transition-all duration-500 ${
          isScrolled
            ? "top-4 w-[90%] max-w-4xl rounded-full border-green-500/40 bg-gray-900/80 shadow-lg"
            : "top-0 w-full max-w-full rounded-none border-transparent bg-gray-900"
        }`}
      >
        <span className="font-bold">Logo</span>
        <nav className="flex gap-4">
          <a href="#">Home</a>
          <a href="#">About</a>
          <a href="#">Contact</a>
        </nav>
      </header>

      <div className="flex h-screen w-full items-center justify-center">
        <h1 className="text-white">Battery: {batteryText}</h1>
      </div>

      <div className="flex h-screen w-full flex-col items-center justify-center">
        <div
          ref={hoverRef}
          className={`flex h-100 w-100 max-w-full items-center justify-center rounded-lg border-2 border-dashed border-green-500 ${
            isTextVisible ? "bg-green-500" : ""
          }`}
        >
          <h1 ref={textRef} className={isTextVisible ? "text-white" : "text-green-500"}>
            {isHovering ? "Hovering" : "Hover me!"}
          </h1>
        </div>
      </div>

      <div className="flex h-screen w-full items-center justify-center"></div>
    </div>
  );
};

export default TestingHooks;
