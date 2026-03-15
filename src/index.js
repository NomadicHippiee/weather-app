import "./style.css";
import { validatedLocation, fetchWeatherData } from "./api/weatherAPI.js"; 
import {processWeatherData} from "./modules/weatherProcessor.js";
import {
  createCurrentWeatherComponent,
  createForecastComponent,
  showLoadingSpinner,
  hideLoadingSpinner,
  showError,
  hideError,
  clearMainContent
} from "./modules/uiRenderer.js";

const mainElement = document.querySelector('main');
const searchForm = document.querySelector('#search-form');
const searchInput = document.querySelector('#search-input');
const temperatureRadios = document.querySelectorAll('input[name="temperature-unit"]');

let currentUnit = "metric"; 

function welcome() {
  const element = document.createElement("div");
  element.textContent = "Search for your a location to get the current weather!";
  return element;
}

mainElement.appendChild(welcome());

async function handleSearch(event) {
  event.preventDefault();

  const location = searchInput.value;

  if (location === "") {
    showError("Please enter a location");
    return;
  }

  showLoadingSpinner();
  hideError();
  clearMainContent();

  try {
    const rawApiData = await fetchWeatherData(location, currentUnit);
    const processedData = processWeatherData(rawApiData, currentUnit);

    const currentComponent = createCurrentWeatherComponent(processedData.current);
    const forecastComponent = createForecastComponent(processedData.forecast);

    mainElement.appendChild(currentComponent);
    mainElement.appendChild(forecastComponent);

    searchInput.value = "";

    hideLoadingSpinner()
  } catch (error) {
    showError(error.message);
    hideLoadingSpinner();
  }
  
}

function handleUnitChange(event) {
  currentUnit = event.target.value;
}

searchForm.addEventListener('submit', handleSearch);

temperatureRadios.forEach((radio) => {
  radio.addEventListener('change', handleUnitChange);
});
