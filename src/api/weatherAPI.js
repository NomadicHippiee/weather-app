const API_KEY = 'LK28FLBSEJKLZRJXCJFEWQ6LT';
const BASE_URL = "https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/";

function validatedLocation(locationInput) {
    const cleanLocation = locationInput.trim();

    if (cleanLocation === "") {
        throw new error("Please enter a location.")
    }

    return cleanLocation;
}

async function fetchWeatherData(location, unitGroup) {
    try {
        const validLocation = validatedLocation(location);
        const url = `${BASE_URL}${encodeURIComponent(validLocation)}?unitGroup=${unitGroup}&key=${API_KEY}&contentType=json&include=days,alerts,current`
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);

        }
        const data = await response.json();
        return data;
        
    } catch (error) {
        console.error('Error fetching weather data: ', error.message);
    }
    
    
}

export {validatedLocation, fetchWeatherData};