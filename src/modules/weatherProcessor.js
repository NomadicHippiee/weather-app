function processCurrentWeather(apiData, unitGroup) {
  let unitSymbol;
  if (unitGroup === "metric") {
    unitSymbol = "°C";
  } else {
    unitSymbol = "°F";
  }

  const current = apiData.currentConditions;

  return {
    location: apiData.resolvedAddress,
    temperature: current.temp,
    tempUnit: unitSymbol,
    condition: current.conditions,
    icon: current.icon,
    feelsLike: current.feelslike,
    humidity: current.humidity,
    moonPhase: current.moonphase,
  };
}

function processForecast(apiData, unitGroup) {
  let unitSymbol;
  if (unitGroup === "metric") {
    unitSymbol = "°C";
  } else {
    unitSymbol = "°F";
  }

  const forecastArray = [];

  for (let i = 1; i < 4; i++) {
    const day = apiData.days[i];

    forecastArray.push({
      date: day.datetime,
      tempMax: day.tempmax,
      tempMin: day.tempmin,
      condition: day.conditions,
      icon: day.icon,
      tempUnit: unitSymbol,
    });
  }

  return forecastArray;
}

function processWeatherData(apiData, unitGroup) {
  const currentData = processCurrentWeather(apiData, unitGroup);
  const forcastData = processForecast(apiData, unitGroup);

  return {
    current: currentData,
    forecast: forcastData,
  };
}

export { processWeatherData };
