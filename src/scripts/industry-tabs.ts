// Tabs for the industry examples: click and arrow keys select, and the tab's
// progress bar advances to the next one when its CSS animation ends, until the visitor uses the tabs.
document.querySelectorAll<HTMLElement>("[data-tabs]").forEach((root) => {
  const tabs = [...root.querySelectorAll<HTMLButtonElement>('[role="tab"]')];

  const select = (index: number) => {
    tabs.forEach((tab, i) => {
      const selected = i === index;
      tab.setAttribute("aria-selected", String(selected));
      tab.tabIndex = selected ? 0 : -1;
      const panel = document.getElementById(tab.getAttribute("aria-controls") ?? "");
      if (panel) panel.hidden = !selected;
    });
  };

  // Covers clicks too: Safari doesn't focus a clicked button, so focus alone isn't enough.
  const stop = () => root.toggleAttribute("data-stopped", true);

  tabs.forEach((tab, index) => {
    tab.addEventListener("focus", stop);
    tab.addEventListener("click", () => {
      stop();
      select(index);
    });
    tab.addEventListener("keydown", (event) => {
      const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
      if (!step) return;
      const next = (index + step + tabs.length) % tabs.length;
      select(next);
      tabs[next].focus();
    });
    tab.querySelector("[data-progress]")?.addEventListener("animationend", () => select((index + 1) % tabs.length));
  });
});
