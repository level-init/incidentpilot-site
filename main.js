(() => {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced) return;

  const bars = document.querySelectorAll(".bars rect");
  bars.forEach((bar, i) => {
    bar.style.transformOrigin = "left center";
    bar.animate(
      [
        { transform: "scaleX(0.35)", opacity: 0.35 },
        { transform: "scaleX(1)", opacity: 1 },
      ],
      {
        duration: 1400,
        delay: 700 + i * 180,
        easing: "cubic-bezier(0.22, 1, 0.36, 1)",
        fill: "forwards",
      }
    );
  });
})();
