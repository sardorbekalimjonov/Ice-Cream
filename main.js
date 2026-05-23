var elHanburBtn = document.getElementById("burger");
var elSiteNavbar = document.getElementById("navbar");

elHanburBtn.addEventListener("click", function () {
  elSiteNavbar.classList.toggle("open-navbar");
});
