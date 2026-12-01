/* RUFIX BARBER — annee.js : met l'année à jour dans le pied de page
   (pages Mentions légales / Confidentialité). Fichier séparé : la politique
   de sécurité du site interdit le JavaScript écrit directement dans le HTML. */
(function () {
  var el = document.getElementById("year");
  if (el) el.textContent = new Date().getFullYear();
})();
