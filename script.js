async function fetchWeather() {
  const searchInput = document.getElementById("search").value.trim();
  const weatherDataSection = document.getElementById("weather-data");
  const apiKey = "f559a89314d688cb1855dd08bccd6e58";

  // Show section
  weatherDataSection.style.display = "flex";

  
  if (searchInput === "") {
    weatherDataSection.innerHTML = `
      <div>
        <h2>Empty Input!</h2>
        <p>Please enter a city name.</p>
      </div>
    `;
    return;
  }

  
  weatherDataSection.innerHTML = `<p>Loading...</p>`;

 
  const location = await getLonAndLat(searchInput, apiKey);

  if (!location) {
    weatherDataSection.innerHTML = `
      <div>
        <h2>Invalid Input: "${searchInput}"</h2>
        <p>Please try again with a valid city name.</p>
      </div>
    `;
    return;
  }


  const weather = await getWeatherData(location.lat, location.lon, apiKey);

  if (!weather) {
    weatherDataSection.innerHTML = `<p>Could not fetch weather data.</p>`;
    return;
  }


  weatherDataSection.innerHTML = `
    <img src="https://openweathermap.org/img/wn/${weather.weather[0].icon}.png" 
         alt="${weather.weather[0].description}" width="100" />
    <div>
      <h2>${weather.name}</h2>
      <p><strong>Temperature:</strong> ${Math.round(weather.main.temp - 273.15)}°C</p>
      <p><strong>Description:</strong> ${weather.weather[0].description}</p>
    </div>
  `;

  // Clear input
  document.getElementById("search").value = "";
}



async function getLonAndLat(searchInput, apiKey) {
  const countryCode = "US";

  const url = `https://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(searchInput)},${countryCode}&limit=1&appid=${apiKey}`;

  try {
    const response = await fetch(url);

    if (!response.ok) {
      console.log("Bad response!", response.status);
      return null;
    }

    const data = await response.json();

    if (data.length === 0) return null;

    return data[0];
  } catch (error) {
    console.log("Error fetching location:", error);
    return null;
  }
}



async function getWeatherData(lat, lon, apiKey) {
  const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}`;

  try {
    const response = await fetch(url);

    if (!response.ok) {
      console.log("Bad response!", response.status);
      return null;
    }

    return await response.json();
  } catch (error) {
    console.log("Error fetching weather:", error);
    return null;
  }
}