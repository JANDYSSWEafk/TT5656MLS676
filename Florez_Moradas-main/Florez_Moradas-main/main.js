window.onload = () => {

  document.body.classList.remove("not-loaded");

  const bubbles = document.querySelector(".bubbles");
  if (bubbles) {
    const bubbleCount = 60;
    for (let i = 0; i < bubbleCount; i++) {
      const b = document.createElement("span");

      b.style.left = Math.random() * 100 + "%";
      b.style.setProperty("--sz", (Math.random() * 0.9 + 0.3).toFixed(2) + "vmin");
      b.style.setProperty("--dur", (Math.random() * 12 + 10).toFixed(2) + "s");
      b.style.setProperty("--del", (Math.random() * 8).toFixed(2) + "s");
      b.style.setProperty("--dr", (Math.random() * 20 - 10).toFixed(2) + "vmin");
      b.style.opacity = (Math.random() * 0.6 + 0.25).toFixed(2);

      bubbles.appendChild(b);
    }
  }

const fireflies = document.querySelector(".fireflies");
if (fireflies) {
  const total = 48; 

  for (let i = 0; i < total; i++) {
    const f = document.createElement("span");


    f.style.left = Math.random() * 100 + "%";
    f.style.top  = Math.random() * 95 + "%"; 

    f.style.setProperty("--sz", (Math.random() * 0.7 + 0.25).toFixed(2) + "vmin");
    f.style.setProperty("--dur", (Math.random() * 8 + 5).toFixed(2) + "s");
    f.style.setProperty("--blink", (Math.random() * 2.2 + 1.2).toFixed(2) + "s");
    f.style.setProperty("--dx", (Math.random() * 28 - 14).toFixed(2) + "vmin");
    f.style.setProperty("--dy", (Math.random() * 26 - 18).toFixed(2) + "vmin");
    f.style.setProperty("--del", (Math.random() * 6).toFixed(2) + "s");

    fireflies.appendChild(f);
  }
}


  const grass = document.querySelector(".grass-fireflies");
  if (grass) {
    const GRASS_TOTAL = 520;   
    const BURST_SIZE = 40;     
    const START_AT_MS = 2000;
    const BURST_EVERY_MS = 380;

    grass.innerHTML = "";

    for (let i = 0; i < GRASS_TOTAL; i++) {
      const g = document.createElement("span");
      g.className = "gfly";
      grass.appendChild(g);
    }

    const all = Array.from(grass.querySelectorAll(".gfly"));

    function shuffle(arr) {
      for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }
      return arr;
    }

    function launch(el, extraDelay = 0) {
      const x = 2 + Math.random() * 96;
      const y = 1 + Math.random() * 24;

      const sz = (Math.random() * 0.22 + 0.10).toFixed(2);
      const dur = (Math.random() * 2.4 + 1.2).toFixed(2);
      const dx = (Math.random() * 26 - 13).toFixed(2);
      const lift = (Math.random() * 20 + 10).toFixed(2);

      el.style.left = x + "%";
      el.style.bottom = y + "%";
      el.style.setProperty("--sz", sz + "vmin");
      el.style.setProperty("--dur", dur + "s");
      el.style.setProperty("--dx", dx + "vmin");
      el.style.setProperty("--lift", lift + "vmin");
      el.style.setProperty("--del", (Math.random() * 0.3 + extraDelay).toFixed(2) + "s");
      el.style.opacity = (Math.random() * 0.6 + 0.35).toFixed(2);

      el.classList.remove("go");
      void el.offsetWidth;
      el.classList.add("go");
    }

    function burst() {
      const picked = shuffle(all.slice()).slice(0, BURST_SIZE);
      picked.forEach((el, i) => launch(el, i * 0.03));
    }

    setTimeout(() => {
      burst();
      setInterval(burst, BURST_EVERY_MS);
    }, START_AT_MS);
  }
};
