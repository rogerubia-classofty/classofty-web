// Botó de tema, compartit amb la resta del web (mateixa clau que index.html).
(function(){
  var root = document.documentElement, b = document.getElementById("theme");
  b.addEventListener("click", function(){
    var cur = root.getAttribute("data-theme") ||
      (matchMedia("(prefers-color-scheme:dark)").matches ? "dark" : "light");
    var next = cur === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try{ localStorage.setItem("classofty-theme", next); }catch(e){}
  });
})();
