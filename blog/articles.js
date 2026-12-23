// Llista d'articles del blog, del més recent al més antic.
// Per publicar-ne un de nou:
//   1. Crea blog/<nom>.html copiant l'article anterior.
//   2. Afegeix-lo al principi d'aquesta llista.
//   3. Canvia l'article de destí de /blog al fitxer _redirects.
//   4. Afegeix l'adreça a sitemap.xml.
var ARTICLES = [
  {url: "/blog/portar-el-taller-amb-un-excel", titol: "Portar el taller amb un Excel: quan n'hi ha prou i quan et fa perdre hores", data: "Desembre del 2026"}
];

(function(){
  var aqui = location.pathname.replace(/\.html$/, "").replace(/\/$/, "");
  var altres = ARTICLES.filter(function(a){ return a.url !== aqui; });
  var caixa = document.getElementById("altres");
  if(!altres.length){ caixa.parentNode.classList.add("sol"); return; }
  var ul = caixa.querySelector("ul");
  altres.forEach(function(a){
    var li = document.createElement("li"), l = document.createElement("a"), t = document.createElement("time");
    l.href = a.url; l.textContent = a.titol; t.textContent = a.data;
    l.appendChild(t); li.appendChild(l); ul.appendChild(li);
  });
  caixa.hidden = false;
})();
