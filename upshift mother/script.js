window.addEventListener("scroll", function() {
  const navbar = document.querySelector(".navbar");
  
  if (window.scrollY > 50) {   // when scrolled more than 50px
    navbar.classList.add("shrink");
  } else {
    navbar.classList.remove("shrink");
  }
});
