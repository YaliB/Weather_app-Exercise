async function GetWeather() {
  const city = document.getElementById("cityInput").value;
  const resultDiv = document.getElementById("weather-result");

  if (!city) {
    alert("Please enter a city name");
    resultDiv.innerHTML = '<p class="error">Please enter a city name.</p>';
    return;
  }

  try {
    // Geocoding API to get latitude and longitude for the city
    const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&language=en&format=json`;
    const geoResponse = await fetch(geoUrl);
    const geoData = await geoResponse.json();

    if (!geoData.results || geoData.results.length === 0) {
      alert("City not found");
      return;
    }

    // Extract latitude and longitude
    const { latitude, longitude, name, country } = geoData.results[0];
    // Fetch weather data using latitude and longitude
    const apiUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&daily=temperature_2m_max,weathercode&current_weather=true&timezone=auto`;
    const weatherResponse = await fetch(apiUrl);
    const weatherData = await weatherResponse.json();

    document.getElementById("weather-result").innerHTML = `
      <h2>Current Weather in ${name}, ${country}</h2>
      <p>Temperature: ${weatherData.current_weather.temperature}°C</p>
      <p>Weather condition: ${getWeatherIcon(
        weatherData.current_weather.weatherCode
      )} </p>
    `;
    const weatherCode = weatherData.current_weather.weathercode;
    const iconClass = getWeatherIcon(weatherCode);

    const iconElement = document.getElementById("weatherIcon");
    iconElement.className = `fas ${iconClass}`;
  } catch (error) {
    alert("Error fetching weather data");
    console.error("Error:", error);
    alert(city);
  }
}

function getWeatherIcon(code) {
  // WMO Weather interpretation codes
  const iconMap = {
    0: "fa-sun", // Clear sky
    1: "fa-cloud-sun", // Mainly clear
    2: "fa-cloud-sun", // Partly cloudy
    3: "fa-cloud", // Overcast
    45: "fa-smog", // Fog
    48: "fa-smog", // Depositing rime fog
    51: "fa-cloud-rain", // Drizzle
    61: "fa-cloud-showers-heavy", // Rain
    71: "fa-snowflake", // Snow
    95: "fa-bolt", // Thunderstorm
  };

  return iconMap[code] || "fa-cloud";
}
