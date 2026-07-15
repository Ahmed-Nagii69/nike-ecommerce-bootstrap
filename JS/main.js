const navbar = document.querySelector(".custom-navbar");

function handleNavbar() {
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
}

handleNavbar();

window.addEventListener("scroll", handleNavbar);
