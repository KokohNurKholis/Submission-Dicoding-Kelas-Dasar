// toogle class active
const navbar = document.querySelector(".navbar");
// menu on click
document.querySelector("#menu").onclick = () => {
  navbar.classList.toggle("active");
};
// sidebar out
const menu = document.querySelector("#menu");

document.addEventListener("click", function (e) {
  if (!menu.contains(e.target) && !navbar.contains(e.target)) {
    navbar.classList.remove("active");
  }
});
