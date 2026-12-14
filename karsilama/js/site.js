/* Yuba Cafe · karşılama sayfası
   - Görünen video oynar, görünmeyen durur; aynı anda tek video.
   - Kendiliğinden oynatma engellenirse ya da hareket azaltılmışsa «Oynat» düğmesi çıkar.
   - Alt gezinti bulunulan bölümü vurgular; «Menüyü aç» sayfadaki ?masa= değerini taşır. */
(function () {
  "use strict";
  var azHareket = window.matchMedia("(prefers-reduced-motion: reduce)");
  var kartlar = Array.prototype.slice.call(document.querySelectorAll(".oto-kart"));
  var oranlar = new Map();
  var etkin = null;

  // ---- Masa numarası: yalnız adreste geçerli bir ?masa= varsa ----
  var masa = new URLSearchParams(location.search).get("masa");
  if (masa && /^\d{1,3}$/.test(masa)) {
    document.getElementById("menu-ac").setAttribute("href", "../?masa=" + masa);
    var etiket = document.getElementById("masa-no");
    etiket.textContent = "Masa " + masa;
    etiket.hidden = false;
  }

  // ---- Video ----
  function videoOf(kart) { return kart.querySelector("video"); }

  function durdur(kart) {
    var v = videoOf(kart);
    if (!v.paused) v.pause();
  }

  function oynat(kart, elle) {
    var v = videoOf(kart);
    if (!elle && (azHareket.matches || kart.dataset.elleDurdu === "1")) {
      kart.classList.add("durdu");
      return;
    }
    if (elle) kart.dataset.elleDurdu = "";
    if (v.preload === "none") v.preload = "auto";
    var s = v.play();
    if (s && typeof s.then === "function") {
      s.then(function () { kart.classList.remove("durdu"); })
       .catch(function () { if (v.paused) kart.classList.add("durdu"); });
    } else {
      kart.classList.remove("durdu");
    }
  }

  function enGorunenSec() {
    var enIyi = null, enOran = 0;
    kartlar.forEach(function (k) {
      var o = oranlar.get(k) || 0;
      if (o > enOran) { enOran = o; enIyi = k; }
    });
    if (enOran < 0.35) enIyi = null;
    kartlar.forEach(function (k) { if (k !== enIyi) durdur(k); });
    if (enIyi && enIyi !== etkin) oynat(enIyi, false);
    else if (enIyi && videoOf(enIyi).paused && !videoOf(enIyi).ended && enIyi.dataset.bekliyor !== "1" && !enIyi.classList.contains("durdu")) oynat(enIyi, false);
    if (!enIyi && etkin) etkin.dataset.elleDurdu = "";
    etkin = enIyi;
  }

  kartlar.forEach(function (kart) {
    var v = videoOf(kart);
    var dugme = kart.querySelector(".oynat");
    if (dugme) dugme.addEventListener("click", function () { etkin = kart; kartlar.forEach(function (k) { if (k !== kart) durdur(k); }); oynat(kart, true); });
    // Videoya dokununca durdur / sürdür (otomatik oynayan içeriği durdurabilmek için)
    v.addEventListener("click", function () {
      if (v.paused) { oynat(kart, true); }
      else { v.pause(); kart.dataset.elleDurdu = "1"; kart.classList.add("durdu"); }
    });
    v.addEventListener("playing", function () { kart.classList.remove("durdu"); });
    // Döngü yerine: son karede kısa bekleyip baştan başlar (data-bekle ms). Sıçrayan döngü olmaz.
    if (v.dataset.bekle) {
      v.addEventListener("ended", function () {
        kart.dataset.bekliyor = "1";
        setTimeout(function () {
          kart.dataset.bekliyor = "";
          if (etkin === kart && kart.dataset.elleDurdu !== "1" && !azHareket.matches) { v.currentTime = 0; oynat(kart, false); }
        }, +v.dataset.bekle);
      });
    }
  });

  if ("IntersectionObserver" in window) {
    var esikler = [0, 0.15, 0.35, 0.5, 0.65, 0.8, 1];
    var videoGozcu = new IntersectionObserver(function (girdiler) {
      girdiler.forEach(function (g) {
        oranlar.set(g.target, g.isIntersecting ? g.intersectionRatio : 0);
        if (!g.isIntersecting) g.target.dataset.elleDurdu = "";
      });
      enGorunenSec();
    }, { threshold: esikler });
    kartlar.forEach(function (k) { videoGozcu.observe(k); });
  } else {
    kartlar.forEach(function (k) { k.classList.add("durdu"); });
  }
  azHareket.addEventListener && azHareket.addEventListener("change", enGorunenSec);

  // ---- Belirme ----
  var belirler = document.querySelectorAll(".belir");
  if ("IntersectionObserver" in window && !azHareket.matches) {
    var belirGozcu = new IntersectionObserver(function (girdiler) {
      girdiler.forEach(function (g) {
        if (g.isIntersecting) { g.target.classList.add("gorundu"); belirGozcu.unobserve(g.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    Array.prototype.forEach.call(belirler, function (e) { belirGozcu.observe(e); });
  } else {
    Array.prototype.forEach.call(belirler, function (e) { e.classList.add("gorundu"); });
  }

  // ---- Alt gezinti ----
  var baglar = Array.prototype.slice.call(document.querySelectorAll(".gezgin a"));
  function kaydir(hedef) {
    hedef.scrollIntoView({ behavior: azHareket.matches ? "auto" : "smooth", block: "start" });
  }
  function bagla(a) {
    a.addEventListener("click", function (e) {
      var id = a.getAttribute("href").slice(1);
      var hedef = document.getElementById(id);
      if (!hedef) return;
      e.preventDefault();
      kaydir(hedef);
      if (history.replaceState) history.replaceState(null, "", location.pathname + location.search + "#" + id);
    });
  }
  baglar.forEach(bagla);
  bagla(document.getElementById("kaydir"));

  function vurgula(id) {
    baglar.forEach(function (a) {
      var aktif = a.dataset.bolum === id;
      a.classList.toggle("aktif", aktif);
      if (aktif) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
    });
  }
  if ("IntersectionObserver" in window) {
    var bolumGozcu = new IntersectionObserver(function (girdiler) {
      girdiler.forEach(function (g) {
        if (g.isIntersecting) vurgula(g.target.id === "acilis" ? null : g.target.id);
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    ["acilis", "gez", "masa", "menu"].forEach(function (id) { bolumGozcu.observe(document.getElementById(id)); });
  }

  // «Kaydırın» oku ilk kaydırmadan sonra çekilir
  var ok = document.getElementById("kaydir");
  function okKontrol() { ok.classList.toggle("sakla", window.scrollY > 40); }
  window.addEventListener("scroll", okKontrol, { passive: true });
  okKontrol();
})();
