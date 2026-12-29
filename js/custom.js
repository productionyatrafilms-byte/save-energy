
// ── Category sidebar navigation ──
var catPages = {
  "0": "./what.html",
  "1": "./about.html",
  "2": "./why.html",
  "3": "./effects.html",
  "4": "./instead.html"
};

document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll(".about-cat-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var cat = this.dataset.cat;
      var target = catPages[cat];
      if (target && !window.location.pathname.endsWith(target.replace("./", ""))) {
        window.location.href = target;
      }
    });
  });
});

// language change js
let currentLang = sessionStorage.getItem("lang");
if (!currentLang) {
    val("English");
} else {
    val(currentLang);
}

function val(selectedLang) {
    sessionStorage.setItem("lang", selectedLang);

    let English = document.getElementById("en");
    let Hindi = document.getElementById("hi");
    let Gujrati = document.getElementById("gu");

    if (selectedLang === "English") {

        document.getElementById("body");
        $(".english").show();
        $(".hindi, .gujrati").hide();

        English.checked = true;
        Hindi.checked = false;
        Gujrati.checked = false;
    }

    if (selectedLang === "Hindi") {
        document.getElementById("body");
        $(".hindi").show();
        $(".english, .gujrati").hide();
        English.checked = false;
        Hindi.checked = true;
        Gujrati.checked = false;
    }

    if (selectedLang === "Gujrati") {
        document.getElementById("body");
        $(".gujrati").show();
        $(".english, .hindi").hide();
        English.checked = false;
        Hindi.checked = false;
        Gujrati.checked = true;
    }

}
/* Build the side navbar from pageData.sideNav (js/data.js). activeIndex is 0-based. */
function renderSideNav(activeIndex) {
  var nav = document.querySelector(".side-nav");
  if (!nav || !window.pageData) return;
  nav.innerHTML = pageData.sideNav
    .map(function (item, i) {
      return (
        '<a href="' + item.href + '" class="page page-' + (i + 1) +
        (i === activeIndex ? " active" : "") + '">' +
        '<div class="nav-num">' + (i + 1) + "</div>" +
        '<div class="nav-text english">' + item.en + "</div>" +
        '<div class="nav-text hindi">' + item.hi + "</div>" +
        '<div class="nav-text gujrati">' + item.gu + "</div>" +
        "</a>"
      );
    })
    .join("");
  // newly added text nodes need the current language show/hide applied
  val(sessionStorage.getItem("lang") || "English");
}

/* Slide videos: the active slide preloads and plays, the inactive ones do not preload and stay paused */
function updateVideoPreload(sw) {
  sw.slides.forEach(function (slide, i) {
    var video = slide.querySelector("video");
    if (!video) return;
    if (i === sw.activeIndex) {
      video.preload = "auto";
      video.play().catch(function () {});
    } else {
      video.preload = "none";
      video.pause();
    }
  });
}

/* Page headings and home menu cards take their text from pageData.sideNav (js/data.js),
   so editing data.js updates them too. */
document.addEventListener("DOMContentLoaded", function () {
  if (!window.pageData) return;
  var page = window.location.pathname.split("/").pop().replace(".html", "");
  pageData.sideNav.forEach(function (item) {
    var file = item.href.replace("./", "").replace(".html", "");
    var targets = [document.querySelector('.menu-card[href="' + item.href + '"] .card-body')];
    if (file === page) targets.push(document.querySelector(".page-title"));
    targets.forEach(function (box) {
      if (!box) return;
      box.querySelector(".english").textContent = item.en;
      box.querySelector(".hindi").textContent = item.hi;
      box.querySelector(".gujrati").textContent = item.gu;
    });
  });
});
