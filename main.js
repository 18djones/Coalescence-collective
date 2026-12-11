(function(){
  // ---- Gallery pieces: edit titles, add image paths in `src` ----
  // Example with a real image: {title:"Sunset", artist:"Jane Doe", src:"images/sunset.jpg"}
  var pieces = [
  {title:"Untitled", artist:"Ronan Pizzino", src:"Pizzino1.jpg", blurb:"Ronan Pizzino is an 11-year old artist based in Lock Haven, PA. Ronan has been creating art since he was a baby, and has a passion for creation that leads him to make new pieces of art every day."},
  {title:"Untitled", artist:"Ronan Pizzino", src:"Pizzino2.jpg", blurb:"Ronan Pizzino is an 11-year old artist based in Lock Haven, PA. Ronan has been creating art since he was a baby, and has a passion for creation that leads him to make new pieces of art every day."},
  {title:"Siren", artist:"Cheyanne Avenbaum", src:"Avenbaum1.png"},
  {title:"Buko", artist:"Cheyanne Avenbaum", src:"Avenbaum2.png"},
  {title:"Mater Dolorosa", artist:"Kate Murphy", src:"Murphy2.jpeg", blurb:"Kate Murphy is an artist based out of Lewisburg, PA. Her works shown here are acrylic on canvas."},
  {title:"Smoked Brisket", artist:"Kate Murphy", src:"Murphy1.jpeg", blurb:"Kate Murphy is an artist based out of Lewisburg, PA. Her works shown here are acrylic on canvas."},
  {title:"Untitled", artist:"Meg White", src:"White1.jpg", blurb:"Meg White's works shown here are acrylic paintings on canvas. #thewhitecanvas2025 #soothingoriginalsbymeg"},
  {title:"Untitled", artist:"Meg White", src:"White2.jpg", blurb:"Meg White's works shown here are acrylic paintings on canvas. #thewhitecanvas2025 #soothingoriginalsbymeg"},
  {title:"Untitled", artist:"Agnes Scanlan", src:"Scanlan1.jpeg"},
  {title:"Untitled", artist:"Agnes Scanlan", src:"Scanlan2.jpeg"},
  {title:"Omphalotus illudens", artist:"Rayne Burgin", src:"Burgin1.jpeg", italic:true, blurb:"Rayne Burgin is an artist based in Lock Haven, PA who enjoys illustrating the creatures around us. The mushroom illustrated here can be found growing all throughout PA."},
  {title:"Tamandua tetradactyla", artist:"Rayne Burgin", src:"Burgin2.jpeg", italic:true, blurb:"Rayne Burgin is an artist based in Lock Haven, PA who enjoys illustrating the creatures around us. She chose to illustrate the tamandua while studying abroad in Belize."},
  {title:"Untitled", artist:"Tyler Wirth", src:"Wirth1.jpeg"},
  {title:"Untitled", artist:"Deanna May", src:"LaMaster1.jpeg", blurb:"Deanna May is an artist based in Mill Hall, PA who specializes in cross stitch. Find more of her work at: deannamaycreations on Instagram, and Deanna May Creations on Facebook."},
  {title:"Untitled", artist:"Deanna May", src:"LaMaster2.jpeg", blurb:"Deanna May is an artist based in Mill Hall, PA who specializes in cross stitch. Find more of her work at: deannamaycreations on Instagram, and Deanna May Creations on Facebook."},
  {title:"Untitled", artist:"Crystal Dawn", src:"Karichner1.jpeg"},
  {title:"Untitled", artist:"Crystal Dawn", src:"Karichner2.jpeg"},
  


  ];
  var grid = document.getElementById("grid");
  var lb = document.getElementById("lightbox");
  pieces.forEach(function(p, idx){
    var b = document.createElement("button");
    b.className = "frame";
    b.type = "button";
    var ph = document.createElement("div");
    ph.className = "ph";
    if (p.src) { var im = document.createElement("img"); im.src = p.src; im.alt = p.title; ph.appendChild(im); }
    else ph.textContent = "Image " + (idx + 1);
    var cap = document.createElement("small");
    cap.textContent = p.title;
    if (p.italic) cap.style.fontStyle = "italic";
    b.appendChild(ph); b.appendChild(cap);
    b.addEventListener("click", function(){
      var big = document.getElementById("lbImg");
      big.innerHTML = "";
      if (p.src) { var i2 = document.createElement("img"); i2.src = p.src; i2.alt = p.title; big.appendChild(i2); }
      else big.textContent = "Image " + (idx + 1);
      var lbT = document.getElementById("lbTitle");
lbT.textContent = "";
var titleEl = document.createElement(p.italic ? "em" : "span");
titleEl.textContent = p.title;
lbT.appendChild(titleEl);
lbT.appendChild(document.createTextNode(" — " + p.artist));
      var blurbEl = document.getElementById("lbBlurb");
blurbEl.textContent = p.blurb || "";
blurbEl.hidden = !p.blurb;
      lb.showModal();
    });
    grid.appendChild(b);
  });
  document.getElementById("lbClose").onclick = function(){ lb.close(); };
  lb.addEventListener("click", function(e){ if (e.target === lb) lb.close(); });

  // ---- Wiggly letters in the home headline ----
  document.querySelectorAll(".wiggle").forEach(function(el){
    var t = el.textContent; el.textContent = ""; el.classList.remove("wiggle");
    el.style.display = "inline";
    t.split("").forEach(function(ch){
      var s = document.createElement("span");
      s.setAttribute("aria-hidden","true");
      s.innerHTML = ch === " " ? "&nbsp;" : ch.replace("&","&amp;");
      el.appendChild(s);
    });
  });

  // ---- Simple page routing (#home, #gallery, #about) ----
  var views = ["home","gallery","about"];
  function route(){
    var h = location.hash.replace("#","");
    if (views.indexOf(h) < 0) h = "home";
    views.forEach(function(v){
      document.getElementById(v).classList.toggle("active", v === h);
    });
    document.querySelectorAll("[data-link]").forEach(function(a){
      if (a.dataset.link === h) a.setAttribute("aria-current","page"); else a.removeAttribute("aria-current");
    });
    document.title = h.charAt(0).toUpperCase() + h.slice(1) + " — The Coalescence Collective";
    window.scrollTo(0,0);
  }
  window.addEventListener("hashchange", route);
  route();
})();
