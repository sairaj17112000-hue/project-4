let reserved = document.querySelector(".reser-btn");
let reservation = document.querySelector(".reservation");
let close = document.querySelector(".cross");
let closein = document.querySelector(".cross-in");
let crossnav = document.querySelector(".cross-nav");
let sidenav = document.querySelector(".bar-icon");
let hidden = document.querySelector(".hidden-nav");
let homepage = document.querySelector(".home-page");
let setting = document.querySelector("#setting");
let hiddendemo = document.querySelector(".hidden-demo");
let options = document.querySelector(".option-btn");
let optionname = document.querySelector(".option-name");
let optionname1 = document.querySelector(".option-name1");
let optionname2 = document.querySelector(".option-name2");
let optionname3 = document.querySelector(".option-name3");
let optionname4 = document.querySelector(".option-name4");
let heart = document.querySelector("#heart");
let book = document.querySelector("#book");
let cart = document.querySelector("#cart");
let navbar = document.querySelector(".navbar");
let reseve = document.querySelector(".reseve");

reseve.addEventListener("click", () => {
  reservation.style.display = "block"; // Open
  document.body.classList.add("no-scroll");
});
close.addEventListener("click", () => {
  reservation.style.display = "none"; // Closed
  document.body.classList.remove("no-scroll");
});
reserved.addEventListener("click", () => {
  reservation.style.display = "block"; // Open
  document.body.classList.add("no-scroll");
});
close.addEventListener("click", () => {
  reservation.style.display = "none"; // Closed
  document.body.classList.remove("no-scroll");
});
sidenav.addEventListener("click", () => {
  hidden.style.display = "block";
  hidden.style.width = "25%"; // Open
  homepage.style.left = "-400px";
  document.body.classList.add("no-scroll");
  closein.style.display = "block";
});
closein.addEventListener("click", () => {
  hidden.style.width = "0%";
  homepage.style.left = "0px"; // Closed
  closein.style.display = "none";
  document.body.classList.remove("no-scroll");
});
setting.addEventListener("click", () => {
  hiddendemo.classList.toggle("setting");

  if (hiddendemo.classList.contains("setting")) {
    hiddendemo.style.display = "block";
    options.style.right = "400px"; // Open
    document.body.classList.add("no-scroll");
    optionname.style.right = "450px";
  } else {
    hiddendemo.style.display = "none";
    options.style.right = "0px"; // Closed
    document.body.classList.remove("no-scroll");
    optionname.style.right = "50px";
  }
});
setting.addEventListener("mouseover", () => {
  optionname1.style.display = "block";
  optionname1.style.top = "6px";
});
setting.addEventListener("mouseout", () => {
  optionname1.style.display = "none";
});
heart.addEventListener("mouseover", () => {
  optionname2.style.display = "block";
  optionname2.style.top = "35px";
});
heart.addEventListener("mouseout", () => {
  optionname2.style.display = "none";
});
book.addEventListener("mouseover", () => {
  optionname3.style.display = "block";
  optionname3.style.top = "65px";
});
book.addEventListener("mouseout", () => {
  optionname3.style.display = "none";
});
cart.addEventListener("mouseover", () => {
  optionname4.style.display = "block";
  optionname4.style.top = "95px";
});
cart.addEventListener("mouseout", () => {
  optionname4.style.display = "none";
});
window.addEventListener("scroll", () => {
  if (window.scrollY > 60) {
    navbar.style.backdropFilter = "blur(12px)";
    navbar.style.position = "fixed";
    homepage.style.Top = "70px";
    navbar.style.height = "65px";
    hidden.style.zIndex = "999999";
    hiddendemo.style.zIndex = "999999";
  } else {
    navbar.style.backdropFilter = "none";
    navbar.style.position = "relative";
    homepage.style.Top = "0px";
    navbar.style.height = "90px";
  }
});
