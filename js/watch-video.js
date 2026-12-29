/* Watch video buttons: any element with data-watch="<video path>" opens that video in a popup.
   Nothing is downloaded until the button is clicked. */
function watchButtonHtml(src, extraClass) {
  return (
    '<button type="button" class="watch-btn ' + extraClass + '" data-watch="' + src + '">' +
    '<img src="./assets/images/watchvideo.png" alt="" />' +
    '<span class="watch-text">' +
    '<span class="english">Watch Video</span>' +
    '<span class="hindi">वीडियो देखें</span>' +
    '<span class="gujrati">વિડિયો જુઓ</span>' +
    "</span></button>"
  );
}

(function () {
  var overlay = document.createElement("div");
  overlay.className = "watch-overlay";
  overlay.hidden = true;
  overlay.innerHTML =
    '<button type="button" class="watch-close" aria-label="Close">&times;</button>' +
    '<video preload="none" controls controlsList="nodownload" disablePictureInPicture playsinline></video>';
  document.body.appendChild(overlay);

  var video = overlay.querySelector("video");
  var paused = [];
  video.addEventListener("contextmenu", function (e) {
    e.preventDefault();
  });

  function open(src) {
    /* quiet the page's own videos while the popup is up */
    paused = Array.prototype.filter.call(document.querySelectorAll("video"), function (v) {
      return v !== video && !v.paused;
    });
    paused.forEach(function (v) {
      v.pause();
    });
    overlay.hidden = false;
    video.preload = "auto";
    video.src = src;
    video.play().catch(function () {});
  }

  function close() {
    if (overlay.hidden) return;
    overlay.hidden = true;
    video.pause();
    video.preload = "none";
    video.removeAttribute("src");
    video.load(); /* stops the download too */
    paused.forEach(function (v) {
      v.play().catch(function () {});
    });
  }

  document.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-watch]");
    if (btn) open(btn.getAttribute("data-watch"));
  });
  overlay.addEventListener("click", function (e) {
    if (e.target !== video) close();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") close();
  });
})();
