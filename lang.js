// Picks the page language before the first paint: ?lang= in the URL, then the visitor's last choice,
// then the browser language (Arabic browsers get Arabic, everyone else English).
(function () {
  var root = document.documentElement;
  var param = new URLSearchParams(location.search).get("lang");
  var saved = null;
  try { saved = localStorage.getItem("lang"); } catch (e) {}
  var browser = (navigator.language || "ar").toLowerCase().indexOf("ar") === 0 ? "ar" : "en";
  var lang = param === "ar" || param === "en" ? param : saved === "ar" || saved === "en" ? saved : browser;

  function apply(next) {
    root.setAttribute("data-lang", next);
    root.setAttribute("lang", next);
    root.setAttribute("dir", next === "ar" ? "rtl" : "ltr");
    var title = root.getAttribute("data-title-" + next);
    if (title) document.title = title;
  }

  apply(lang);

  document.addEventListener("DOMContentLoaded", function () {
    var button = document.querySelector(".lang-toggle");
    if (!button) return;
    button.addEventListener("click", function () {
      var next = root.getAttribute("data-lang") === "ar" ? "en" : "ar";
      apply(next);
      try { localStorage.setItem("lang", next); } catch (e) {}
      var url = new URL(location.href);
      url.searchParams.set("lang", next);
      history.replaceState(null, "", url);
    });
  });
})();
