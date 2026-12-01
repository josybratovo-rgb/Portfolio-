/* =========================================================
   theme.js : mode clair / sombre partagé entre toutes les pages
   Charger dans le <head> : <script src="theme.js"></script>
   Le choix est gardé dans le navigateur (clé "theme") pour tout le site.
   ========================================================= */
(function () {
  var KEY = 'theme';

  function getSaved() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }
  function save(v) {
    try { localStorage.setItem(KEY, v); } catch (e) {}
  }

  // Appliqué tout de suite (dans le head) pour éviter un flash de mauvaise couleur
  function apply(theme) {
    var light = theme === 'light';
    if (light) document.documentElement.setAttribute('data-theme', 'light');
    else document.documentElement.removeAttribute('data-theme');
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', light ? '#f4f7fb' : '#070a0e');
  }

  function isLight() {
    return document.documentElement.getAttribute('data-theme') === 'light';
  }

  apply(getSaved());

  // Si l'utilisateur change de mode dans un autre onglet, on suit le changement
  window.addEventListener('storage', function (e) {
    if (e.key === KEY) { apply(e.newValue); refresh(); }
  });

  var btn = null;

  function refresh() {
    if (!btn) return;
    var label = isLight() ? 'Passer en mode sombre' : 'Passer en mode clair';
    btn.setAttribute('aria-label', label);
    btn.title = label;
    btn.innerHTML = isLight() ? '<i class="fas fa-moon"></i>' : '<i class="fas fa-sun"></i>';
  }

  function inject() {
    // La page d'accueil a déjà son propre bouton : on ne le double pas
    if (document.getElementById('theme-btn')) return;

    var host = document.querySelector('.nav-actions, .works-nav, .nav-main, .topbar-inner, .navbar');
    if (!host) return;

    btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'theme-toggle';
    btn.addEventListener('click', function () {
      var next = isLight() ? 'dark' : 'light';
      apply(next);
      save(next);
      refresh();
    });
    host.appendChild(btn);
    refresh();
  }

  document.addEventListener('DOMContentLoaded', inject);
})();
