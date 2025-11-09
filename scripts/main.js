const myImage = document.querySelector("img");

myImage.addEventListener("click", () => {
  const mySrc = myImage.getAttribute("src");
  if (mySrc === "images/Dead_Fish_Alaska.jpg") {
    myImage.setAttribute("src", "images/GambianMudskippers.jpg");
  } else {
    myImage.setAttribute("src", "images/Dead_Fish_Alaska.jpg");
  }
});

let myButton = document.querySelector("button");
let myHeading = document.querySelector("h1");

function setUserName() {
  const myName = prompt("Please enter your name.");
  if (!myName) {
    setUserName();
  } else {
    localStorage.setItem("name", myName);
    myHeading.textContent = `Are you a fish, ${myName}?`;
  }
}

if (!localStorage.getItem("name")) {
  setUserName();
} else {
  const storedName = localStorage.getItem("name");
  myHeading.textContent = `Are you a fish, ${storedName}?`;
}

myButton.addEventListener("click", () => {
  setUserName();
});
