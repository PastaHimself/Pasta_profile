/* Progressive enhancement only: all releases and contact details work without JS. */
(() => {
  const views = {
    sunset: { file: "overlook-sunset.webp", caption: "01 / Sunset overlook", alt: "The setting sun lights the horizon beyond a forested Bedrock hillside under long block clouds." },
    daylight: { file: "overlook-daylight.webp", caption: "02 / Daylight overlook", alt: "Bright daylight falls across a steep green hillside above a forested river valley." },
    kelp: { file: "kelp-forest.webp", caption: "03 / Kelp forest", alt: "Sunlight filters through blue water onto tall waving stalks of kelp." }
  };
  const chooser = document.querySelector(".scenes");
  const controls = Array.from(chooser.querySelectorAll("button"));
  const image = document.getElementById("scene-image");
  const caption = document.getElementById("scene-caption");
  let generation = 0;
  chooser.hidden = false;
  controls.forEach(button => button.addEventListener("click", () => {
    const current = ++generation;
    const view = views[button.dataset.view];
    const next = new Image();
    next.onload = () => {
      if (current !== generation) return;
      image.src = next.src;
      image.alt = view.alt;
      caption.textContent = view.caption;
      controls.forEach(other => other.setAttribute("aria-pressed", String(other === button)));
    };
    next.onerror = () => {
      if (current === generation) caption.textContent = "Scene unavailable. Choose another view.";
    };
    next.src = new URL("assets/field-guide/" + view.file, document.baseURI).href;
  }));
  const copy = document.getElementById("copy-handle");
  const handle = document.getElementById("discord-username");
  const status = document.getElementById("copy-status");
  if (navigator.clipboard?.writeText) {
    copy.hidden = false;
    copy.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(handle.textContent.trim());
        status.textContent = "Username copied.";
      } catch {
        status.textContent = "Copy unavailable. Select the username to copy it manually.";
      }
    });
  }
})();
