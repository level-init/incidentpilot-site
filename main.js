(() => {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced) return;

  const bars = document.querySelectorAll(".ev-bar");
  bars.forEach((bar, i) => {
    const target = getComputedStyle(bar).getPropertyValue("--w").trim() || "70%";
    bar.animate(
      [
        { width: "0%", opacity: 0.35 },
        { width: target, opacity: 0.95 },
      ],
      {
        duration: 1100,
        delay: 750 + i * 160,
        easing: "cubic-bezier(0.22, 1, 0.36, 1)",
        fill: "forwards",
      }
    );
  });

  const focus = document.querySelector(".pane-item.focus");
  if (focus) {
    focus.animate(
      [
        { outlineColor: "rgba(15, 110, 106, 0.35)" },
        { outlineColor: "rgba(15, 110, 106, 1)" },
        { outlineColor: "rgba(15, 110, 106, 0.55)" },
      ],
      {
        duration: 2200,
        delay: 1100,
        easing: "ease-in-out",
        iterations: 2,
      }
    );
  }
})();
