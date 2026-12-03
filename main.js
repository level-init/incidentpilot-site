(() => {
  const root = document.documentElement;
  const key = "ip-theme";
  const saved = localStorage.getItem(key);
  if (saved === "light" || saved === "dark") root.setAttribute("data-theme", saved);

  const btn = document.querySelector("[data-theme-toggle]");
  if (btn) {
    const sync = () => {
      const cur = root.getAttribute("data-theme") || "auto";
      btn.setAttribute("aria-label", `Theme: ${cur}. Click to cycle.`);
      btn.textContent = cur === "dark" ? "Dark" : cur === "light" ? "Light" : "Auto";
    };
    sync();
    btn.addEventListener("click", () => {
      const order = ["auto", "light", "dark"];
      const cur = root.getAttribute("data-theme") || "auto";
      const next = order[(order.indexOf(cur) + 1) % order.length];
      if (next === "auto") {
        root.removeAttribute("data-theme");
        localStorage.removeItem(key);
      } else {
        root.setAttribute("data-theme", next);
        localStorage.setItem(key, next);
      }
      sync();
    });
  }

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  document.querySelectorAll(".ev-bar").forEach((bar, i) => {
    const target = getComputedStyle(bar).getPropertyValue("--w").trim() || "70%";
    bar.animate(
      [
        { width: "0%", opacity: 0.35 },
        { width: target, opacity: 0.95 },
      ],
      {
        duration: 1000,
        delay: 400 + i * 140,
        easing: "cubic-bezier(0.22, 1, 0.36, 1)",
        fill: "forwards",
      }
    );
  });
})();
