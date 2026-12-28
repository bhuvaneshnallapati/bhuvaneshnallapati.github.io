(() => {
  const backgrounds = [
    { file: "assets/mountain-background.png", name: "mountains", shadeTop: ".52", shadeBottom: ".68" },
    { file: "assets/forest-sunrise.jpg", name: "forest sunrise", shadeTop: ".72", shadeBottom: ".76" },
    { file: "assets/ocean-sunset.jpg", name: "ocean sunset", shadeTop: ".7", shadeBottom: ".75" },
    { file: "assets/desert-skies.jpg", name: "desert night sky", shadeTop: ".64", shadeBottom: ".74" },
    { file: "assets/lake-mountains.jpg", name: "mountain lake", shadeTop: ".75", shadeBottom: ".78" },
  ];

  const button = document.getElementById("change-background");
  const status = document.getElementById("background-status");
  if (!button || !status) return;

  const storageKey = "home-background-index";
  let index = 0;
  try {
    const saved = Number(window.localStorage.getItem(storageKey));
    if (Number.isInteger(saved) && saved >= 0 && saved < backgrounds.length) index = saved;
  } catch (_) {
    // The button still works if browser storage is unavailable.
  }

  function showBackground() {
    const background = backgrounds[index];
    document.body.style.setProperty("--home-background", `url("${background.file}")`);
    document.body.style.setProperty("--shade-top", background.shadeTop);
    document.body.style.setProperty("--shade-bottom", background.shadeBottom);
    button.setAttribute("aria-label", `Change Background. Current: ${background.name}.`);
    status.textContent = `${background.name} background selected`;
  }

  showBackground();
  backgrounds.forEach(({ file }) => { const image = new Image(); image.src = file; });

  button.addEventListener("click", () => {
    index = (index + 1) % backgrounds.length;
    showBackground();
    try { window.localStorage.setItem(storageKey, String(index)); } catch (_) { /* Storage is optional. */ }
  });
})();
