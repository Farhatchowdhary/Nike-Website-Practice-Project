const heartIcon = document.querySelector(".heart-icon");
const svg = heartIcon.querySelector("svg");

heartIcon.addEventListener("click", () => {
  svg.classList.toggle("heart-active");
});
