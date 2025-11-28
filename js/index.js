const inputSearch = document.getElementById("main-search");

const modal = document.querySelector(".modal");
const signInBtn = document.querySelector(".nav__sign-in");

const inputEmail = document.getElementById("email__sign-in");
const change = document.querySelector(".change-sign-in");
const continueBtn = document.querySelector(".continue-btn");

const joinUsBtn = document.querySelector(".nav__join");

const heartIcon = document.querySelector(".heart-icon");
const svg = heartIcon.querySelector("svg");

inputSearch.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    if (inputSearch.value.trim().length < 3) {
      alert("Invalid: Please enter a location");
    } else {
      alert("Location Successful");
    }
  }
});

signInBtn.addEventListener("click", (e) => {
  e.preventDefault();
  modal.classList.remove("hidden");
  modal.classList.add("modal_is-opened");
  console.log("Modal is opened");
});


const emails = []
inputEmail.addEventListener("input", () => {
  const email = inputEmail.value.trim();
  if (email.length < 3) {
    console.log("Too short");
  } else {
    console.log("Looks good");
  }
  // const index = emails.indexOf(email);
  // emails.splice(index, 1);
});

change.addEventListener("click", () => {
  const email = inputEmail.value.trim();
  const index = emails.indexOf(email);
  emails.splice(index, 1);
  inputEmail.value = "";
});


continueBtn.addEventListener('click', () => {
  alert("Email entered successfully logged in")
  
});

joinUsBtn.addEventListener("click", (e) =>  {
e.preventDefault();
window.location.href = "join-us.html";
});

heartIcon.addEventListener('click', () => {
svg.classList.toggle("heart-active");
})






