import "./style.css";

console.log("Webpack is alive!");

const mainElement = document.querySelector('main')

function welcome() {
  const element = document.createElement("div");
  element.textContent = "Search for your a location to get the current weather!";
  return element;
}

mainElement.appendChild(welcome());
