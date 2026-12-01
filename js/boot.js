/* =====================================================================
   RUFIX BARBER — boot.js
   Animation d'entrée : décision immédiate, exécutée AVANT l'affichage
   pour éviter tout flash du hero.
     - html.motion    : animations autorisées (pas de « réduire les animations »)
     - html.has-intro : l'intro s'affiche (1re visite de la session, sans ancre)
   Sécurité : si js/intro.js ne se charge pas, tout redevient visible.

   (Ce code était auparavant écrit directement dans index.html. Il est
    désormais dans un fichier séparé pour que la politique de sécurité du
    site (Content-Security-Policy) puisse interdire tout script « en ligne ».)
   ===================================================================== */
(function () {
  var d = document.documentElement;
  if (!window.matchMedia || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  d.classList.add("motion");
  var seen = false;
  try { seen = sessionStorage.getItem("rufix_intro_seen") === "1"; } catch (e) {}
  var deepLink = location.hash && location.hash !== "#accueil";
  if (!seen && !deepLink) d.classList.add("has-intro");
  window.__rufixIntroFailsafe = setTimeout(function () {
    d.classList.remove("motion", "has-intro");
  }, 8000);
})();
