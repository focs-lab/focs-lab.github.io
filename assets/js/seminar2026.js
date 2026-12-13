// Each seminar title gets one arrival pass and a replay when hovered.
(() => {
  const motion = window.matchMedia("(prefers-reduced-motion: reduce), (forced-colors: active)");
  document.querySelectorAll(".title-stitch").forEach(stitch => {
    let arrival;
    let played = false;
    function playSpark() {
      window.clearTimeout(arrival);
      played = true;
      if (!motion.matches) stitch.classList.add("is-sparking");
    }
    function scheduleArrival() {
      if (!played) arrival = window.setTimeout(playSpark, 350);
    }
    function reset() {
      window.clearTimeout(arrival);
      stitch.classList.remove("is-sparking");
    }
    if (document.readyState === "complete") scheduleArrival();
    else window.addEventListener("load", scheduleArrival, { once: true });
    stitch.parentElement.addEventListener("pointerenter", playSpark);
    stitch.addEventListener("pointerenter", playSpark);
    stitch.addEventListener("animationend", event => {
      if (event.animationName === "title-stitch-spark") reset();
    });
    stitch.addEventListener("animationcancel", reset);
    motion.addEventListener("change", reset);
    window.addEventListener("pagehide", reset);
    window.addEventListener("pageshow", event => {
      if (event.persisted) {
        played = false;
        scheduleArrival();
      }
    });
  });
})();
