
function createCurrentWeatherComponent(currentWeatherData) {
    const container = document.createElement('div');
    container.className ='current-weather-component component';

    const location = document.createElement('h2');
    location.textContent = currentWeatherData.location;

    container.appendChild(location);

    const temperature = document.createElement('p');
    temperature.textContent = currentWeatherData.temperature + currentWeatherData.tempUnit;

    container.appendChild(temperature);

    const condition = document.createElement('p');
    condition.textContent = currentWeatherData.condition;
    container.appendChild(condition);

    const feelsLike = document.createElement('p');
    feelsLike.textContent = "Feels like: " + currentWeatherData.feelsLike + currentWeatherData.tempUnit;
    container.appendChild(feelsLike);

    const humidity = document.createElement('p');
    humidity.textContent = "Humidity: " + currentWeatherData.humidity + "%";
    container.appendChild(humidity);

    const moonPhase = document.createElement('p');
    moonPhase.textContent = "Moon phase: " + currentWeatherData.moonPhase;
    container.appendChild(moonPhase);

    return container; 
}

function createForecastComponent(forecastArray) {
    const container = document.createElement('div');
    const cardContainer = document.createElement('div');
    cardContainer.className = 'card-container'
    container.className = 'forecast-component component';

    const title = document.createElement('h3');
    title.textContent = "3-Day Forecast"; 
    container.appendChild(title);

    forecastArray.forEach((day) =>{
        const card = document.createElement('div');
        card.className = 'forecast-card';
        const dateText = document.createElement('h4');
        const dateObj = new Date(day.date);
        const dayName = dateObj.toLocaleDateString('en-US', {weekday: 'long'});
        dateText.textContent = dayName;
        card.appendChild(dateText);

        const condition = document.createElement('p');
        condition.textContent = day.condition;
        card.appendChild(condition);

        const maxTemp = document.createElement('p');
        maxTemp.textContent = "High: " + day.tempMax + day.tempUnit;
        const lowTemp = document.createElement('p');
        lowTemp.textContent = "Low: " + day.tempMin + day.tempUnit;
        card.append(maxTemp, lowTemp);
        cardContainer.appendChild(card);
    })

    container.appendChild(cardContainer);

    return container; 
}

function showLoadingSpinner() {
    const loadingSpinner = document.querySelector('#loading-spinner');
    loadingSpinner.classList.remove('hide');
    loadingSpinner.classList.add('show')
}

function hideLoadingSpinner() {
    const loadingSpinner = document.querySelector('#loading-spinner');
        loadingSpinner.classList.remove('show');
    loadingSpinner.classList.add('hide');
}

function showError(errorMessage) {
    let errorContainer = document.querySelector('#error-container');
    if (!errorContainer) {
        errorContainer = document.createElement('div');
        errorContainer.id = 'error-container';
        document.body.appendChild(errorContainer)
    }

    errorContainer.textContent = errorMessage;
    errorContainer.classList.remove('hide');
    errorContainer.classList.add('show');
}

function hideError() {
    const errorContainer = document.querySelector('#error-container');
    if (errorContainer) {
            errorContainer.classList.add('hide');
    errorContainer.classList.remove('show');

    }
}

function clearMainContent() {
    const main = document.querySelector('main');
    main.innerHTML = "";
}

export { createCurrentWeatherComponent, createForecastComponent, showLoadingSpinner, hideLoadingSpinner, showError, hideError, clearMainContent }