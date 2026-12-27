// 404 game: shows the dot under a cup, shuffles the three cups, then lets the visitor guess.
const game = document.querySelector<HTMLElement>("[data-cup-game]");

if (game) {
  const table = game.querySelector<HTMLElement>("[data-table]")!;
  const cups = [...game.querySelectorAll<HTMLButtonElement>("[data-cup]")];
  const start = game.querySelector<HTMLButtonElement>("[data-start]")!;
  const message = game.querySelector<HTMLElement>("[data-message]")!;
  const score = game.querySelector<HTMLElement>("[data-score]")!;
  let streak = 0;

  const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
  const random = (length: number) => Math.floor(Math.random() * length);
  const slot = (cup: HTMLElement) => Number(cup.style.getPropertyValue("--slot"));

  // Swaps two cups; one passes in front and the other behind, so they can be followed.
  const swap = async (duration: number) => {
    const first = random(3);
    const pair = [cups[first], cups[(first + 1 + random(2)) % 3]];
    const slots = pair.map(slot);
    pair.forEach((cup, index) => {
      cup.style.setProperty("--slot", String(slots[1 - index]));
      cup.style.zIndex = String(1 - index);
      const depth = index === 0 ? "1.25rem" : "-1.25rem";
      cup.firstElementChild!.animate({ translate: ["0 0", `0 ${depth}`, "0 0"] }, duration);
    });
    await wait(duration + 40);
  };

  const shuffle = async (fromKeyboard: boolean) => {
    start.disabled = true;
    cups.forEach((cup) => {
      cup.disabled = true;
      delete cup.dataset.open;
      delete cup.dataset.ball;
    });
    const winner = cups[random(3)];
    winner.dataset.ball = winner.dataset.open = "";
    message.textContent = "Itt a pötty, jól figyelj!";
    await wait(1100);
    delete winner.dataset.open;
    await wait(400);

    message.textContent = "Keverünk…";
    // Each correct guess in a row makes the shuffle longer and faster.
    const duration = Math.max(170, 420 - streak * 50);
    table.style.setProperty("--swap", `${duration}ms`);
    for (let i = 0; i < 6 + streak * 2; i++) await swap(duration);

    // Keep the tab order and the labels in step with what is on screen.
    [...cups]
      .sort((a, b) => slot(a) - slot(b))
      .forEach((cup, index) => {
        cup.setAttribute("aria-label", `${index + 1}. pohár`);
        cup.disabled = false;
        table.append(cup);
      });
    message.textContent = "Melyik pohár alatt van?";
    if (fromKeyboard) table.querySelector("button")!.focus({ preventScroll: true });
  };

  const guess = (picked: HTMLButtonElement) => {
    const winner = cups.find((cup) => "ball" in cup.dataset)!;
    cups.forEach((cup) => (cup.disabled = true));
    picked.dataset.open = winner.dataset.open = "";
    const won = picked === winner;
    streak = won ? streak + 1 : 0;
    score.textContent = String(streak);
    message.textContent = won
      ? "Eltaláltad! A pöttyöt megtaláltad, az oldalt még keressük."
      : "Mellé! A pötty jót nevet a másik pohár alatt.";
    start.textContent = won ? "Jöhet a következő" : "Visszavágó";
    start.disabled = false;
  };

  start.addEventListener("click", (event) => shuffle(event.detail === 0));
  cups.forEach((cup) => cup.addEventListener("click", () => guess(cup)));
}
