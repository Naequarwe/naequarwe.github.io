/* Shared page loader. Keeps the original 3-second loading screen. */
(() => {
  "use strict";

  function showPage() {
    const loader = document.getElementById("loader");
    const content = document.getElementById("myDiv");

    if (loader) loader.style.display = "none";
    if (content) content.style.display = "block";
  }

  window.addEventListener("load", () => {
    window.setTimeout(showPage, 3000);
  });
})();
