// Using Open-Meteo - completely free weather API (no key required, no CORS issues)
const GEOCODING_URL = "https://geocoding-api.open-meteo.com/v1/search";
const WEATHER_URL = "https://api.open-meteo.com/v1/forecast";

// Map variables
let weatherMap = null;
let currentWeatherLayer = null;
let currentMapLayer = "temp";
let currentLocation = { lat: 40.7128, lng: -74.006 }; // Default to New York

// Initialize interactive weather map
function initializeMap() {
  if (weatherMap) {
    weatherMap.remove(); // Remove existing map
  }

  weatherMap = L.map("weatherMap").setView(
    [currentLocation.lat, currentLocation.lng],
    8
  );

  // Add OpenStreetMap tiles (free)
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "© OpenStreetMap contributors",
    maxZoom: 18,
  }).addTo(weatherMap);

  // Add weather layer
  addWeatherLayer(currentMapLayer);

  // Add location marker
  L.marker([currentLocation.lat, currentLocation.lng])
    .addTo(weatherMap)
    .bindPopup(
      `📍 Current Location<br>${
        document.getElementById("location").textContent
      }`
    )
    .openPopup();
}

// Add weather overlay layers (using OpenWeatherMap tiles - free tier)
function addWeatherLayer(layerType) {
  // Remove existing weather layer
  if (currentWeatherLayer) {
    weatherMap.removeLayer(currentWeatherLayer);
  }

  let layerUrl;
  let opacity = 0.6;

  switch (layerType) {
    case "temp":
      layerUrl = `https://tile.openweathermap.org/map/temp_new/{z}/{x}/{y}.png?appid=439d4b804bc8187953eb36d2a8c26a02`;
      break;
    case "clouds":
      layerUrl = `https://tile.openweathermap.org/map/clouds_new/{z}/{x}/{y}.png?appid=439d4b804bc8187953eb36d2a8c26a02`;
      break;
    case "precipitation":
      layerUrl = `https://tile.openweathermap.org/map/precipitation_new/{z}/{x}/{y}.png?appid=439d4b804bc8187953eb36d2a8c26a02`;
      break;
  }

  // Note: Using a demo API key - in production, you'd want your own free key
  currentWeatherLayer = L.tileLayer(layerUrl, {
    attribution: "© OpenWeatherMap",
    opacity: opacity,
    maxZoom: 18,
  }).addTo(weatherMap);

  currentMapLayer = layerType;
}

// Toggle weather layers
function toggleMapLayer(layerType) {
  // Update button styles
  document
    .querySelectorAll(".map-control-btn")
    .forEach((btn) => btn.classList.remove("active"));
  document
    .getElementById(
      layerType === "temp"
        ? "tempBtn"
        : layerType === "clouds"
        ? "cloudsBtn"
        : "precipBtn"
    )
    .classList.add("active");

  addWeatherLayer(layerType);
}
const weatherIconMap = {
  0: "☀️", // Clear sky
  1: "🌤️", // Mainly clear
  2: "⛅", // Partly cloudy
  3: "☁️", // Overcast
  45: "🌫️", // Fog
  48: "🌫️", // Depositing rime fog
  51: "🌦️", // Light drizzle
  53: "🌦️", // Moderate drizzle
  55: "🌧️", // Dense drizzle
  56: "🌧️", // Light freezing drizzle
  57: "🌧️", // Dense freezing drizzle
  61: "🌧️", // Slight rain
  63: "🌧️", // Moderate rain
  65: "🌧️", // Heavy rain
  66: "🌧️", // Light freezing rain
  67: "🌧️", // Heavy freezing rain
  71: "❄️", // Slight snow fall
  73: "❄️", // Moderate snow fall
  75: "❄️", // Heavy snow fall
  77: "❄️", // Snow grains
  80: "🌦️", // Slight rain showers
  81: "🌧️", // Moderate rain showers
  82: "🌧️", // Violent rain showers
  85: "❄️", // Slight snow showers
  86: "❄️", // Heavy snow showers
  95: "⛈️", // Thunderstorm
  96: "⛈️", // Thunderstorm with slight hail
  99: "⛈️", // Thunderstorm with heavy hail
};

function getWeatherIcon(weatherCode) {
  return weatherIconMap[weatherCode] || "🌤️";
}

function getWeatherDescription(weatherCode) {
  const descriptions = {
    0: "Clear sky",
    1: "Mainly clear",
    2: "Partly cloudy",
    3: "Overcast",
    45: "Foggy",
    48: "Depositing rime fog",
    51: "Light drizzle",
    53: "Moderate drizzle",
    55: "Dense drizzle",
    61: "Slight rain",
    63: "Moderate rain",
    65: "Heavy rain",
    71: "Slight snow",
    73: "Moderate snow",
    75: "Heavy snow",
    80: "Light rain showers",
    81: "Moderate rain showers",
    82: "Heavy rain showers",
    95: "Thunderstorm",
    96: "Thunderstorm with hail",
    99: "Severe thunderstorm",
  };
  return descriptions[weatherCode] || "Unknown";
}

// Get coordinates for a city name
async function getCoordinates(cityName) {
  try {
    const response = await fetch(
      `${GEOCODING_URL}?name=${encodeURIComponent(
        cityName
      )}&count=1&language=en&format=json`
    );
    if (!response.ok) {
      throw new Error("Location not found");
    }
    const data = await response.json();
    if (!data.results || data.results.length === 0) {
      throw new Error(`Location "${cityName}" not found`);
    }
    return data.results[0];
  } catch (error) {
    console.error("Error getting coordinates:", error);
    throw error;
  }
}

// Weather code mapping to emojis (based on WMO weather codes)

// Fetch weather data from Open-Meteo (completely free, no CORS issues)
async function fetchWeatherData(cityName) {
  try {
    // First, get coordinates for the city
    const location = await getCoordinates(cityName);
    const { latitude, longitude, name, country } = location;

    // Fetch weather data using coordinates
    const response = await fetch(
      `${WEATHER_URL}?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,uv_index&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto`
    );

    if (!response.ok) {
      throw new Error("Weather data not available");
    }

    const data = await response.json();
    const current = data.current;
    const daily = data.daily;

    // Create forecast for next 5 days
    const forecast = daily.time.slice(0, 5).map((date, index) => {
      const forecastDate = new Date(date);
      const dayNames = ["Today", "Tomorrow"];
      const dayName =
        dayNames[index] ||
        forecastDate.toLocaleDateString("en-US", { weekday: "long" });

      return {
        date: dayName,
        icon: getWeatherIcon(daily.weather_code[index]),
        high: Math.round(daily.temperature_2m_max[index]),
        low: Math.round(daily.temperature_2m_min[index]),
        desc: getWeatherDescription(daily.weather_code[index]),
      };
    });

    return {
      current: {
        temp: Math.round(current.temperature_2m),
        feelsLike: Math.round(current.apparent_temperature),
        humidity: current.relative_humidity_2m,
        windSpeed: Math.round(current.wind_speed_10m * 3.6), // Convert m/s to km/h
        uvIndex: current.uv_index ? Math.round(current.uv_index) : "N/A",
        icon: getWeatherIcon(current.weather_code),
        description: getWeatherDescription(current.weather_code),
        location: `${name}, ${country}`,
      },
      coordinates: { latitude, longitude }, // Include coordinates for map
      forecast: forecast,
      alerts: "No active weather alerts",
    };
  } catch (error) {
    console.error("Error fetching weather:", error);
    throw error;
  }
}

function updateBackground(weather) {
  const body = document.body;
  const weatherType = weather.toLowerCase();

  if (weatherType.includes("sunny") || weatherType.includes("clear")) {
    body.style.background =
      "linear-gradient(135deg, #74b9ff 0%, #0984e3 50%, #fdcb6e 100%)";
  } else if (weatherType.includes("rain") || weatherType.includes("storm")) {
    body.style.background =
      "linear-gradient(135deg, #636e72 0%, #2d3436 50%, #74b9ff 100%)";
  } else if (weatherType.includes("cloud")) {
    body.style.background =
      "linear-gradient(135deg, #a29bfe 0%, #6c5ce7 50%, #74b9ff 100%)";
  } else if (weatherType.includes("snow")) {
    body.style.background =
      "linear-gradient(135deg, #ddd6fe 0%, #a29bfe 50%, #74b9ff 100%)";
  }
}

function updateWeatherDisplay(data) {
  document.getElementById("weatherIcon").textContent = data.current.icon;
  document.getElementById("temperature").textContent = `${data.current.temp}°C`;
  document.getElementById("location").textContent = data.current.location;
  document.getElementById(
    "feelsLike"
  ).textContent = `${data.current.feelsLike}°C`;
  document.getElementById("humidity").textContent = `${data.current.humidity}%`;
  document.getElementById(
    "windSpeed"
  ).textContent = `${data.current.windSpeed} km/h`;
  document.getElementById("uvIndex").textContent = data.current.uvIndex;

  // Update the alerts section with weather info instead
  document.getElementById("alertContent").innerHTML = `
                <strong>Current Conditions:</strong><br>
                ${data.current.description}<br>
                <small>Last updated: ${new Date().toLocaleTimeString()}</small>
            `;

  updateBackground(data.current.description);
  updateForecast(data.forecast);

  // Update map location if coordinates are available
  if (data.coordinates) {
    currentLocation = {
      lat: data.coordinates.latitude,
      lng: data.coordinates.longitude,
    };
    if (weatherMap) {
      weatherMap.setView([currentLocation.lat, currentLocation.lng], 8);
      // Update marker
      weatherMap.eachLayer((layer) => {
        if (layer instanceof L.Marker) {
          weatherMap.removeLayer(layer);
        }
      });
      L.marker([currentLocation.lat, currentLocation.lng])
        .addTo(weatherMap)
        .bindPopup(
          `📍 ${data.current.location}<br>Temp: ${data.current.temp}°C`
        )
        .openPopup();
    }
  }
}

function updateForecast(forecast) {
  const forecastContainer = document.getElementById("forecast");
  forecastContainer.innerHTML = "";

  forecast.forEach((day) => {
    const dayElement = document.createElement("div");
    dayElement.className = "forecast-day";
    dayElement.innerHTML = `
                    <div class="forecast-date">${day.date}</div>
                    <div class="forecast-icon">${day.icon}</div>
                    <div class="forecast-temp">${day.high}°/${day.low}°</div>
                    <div class="forecast-desc">${day.desc}</div>
                `;
    forecastContainer.appendChild(dayElement);
  });
}

function showLoading() {
  document.getElementById("loading").style.display = "block";
  document.getElementById("dashboard").style.opacity = "0.5";
}

function hideLoading() {
  document.getElementById("loading").style.display = "none";
  document.getElementById("dashboard").style.opacity = "1";
}

async function searchWeather() {
  const input = document.getElementById("locationInput");
  const cityName = input.value.trim();

  if (!cityName) {
    alert("Please enter a city name");
    return;
  }

  showLoading();

  try {
    const weatherData = await fetchWeatherData(cityName);
    updateWeatherDisplay(weatherData);
  } catch (error) {
    alert(`Error: ${error.message}. Please check the city name and try again.`);
  } finally {
    hideLoading();
  }
}

// Allow Enter key to search
document
  .getElementById("locationInput")
  .addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
      searchWeather();
    }
  });

// Initialize with default weather (New York as example)
window.addEventListener("load", async function () {
  try {
    const weatherData = await fetchWeatherData("New York");
    updateWeatherDisplay(weatherData);

    // Initialize the interactive map after weather data loads
    setTimeout(() => {
      initializeMap();
    }, 500);
  } catch (error) {
    console.error("Error loading default weather:", error);
    // Show placeholder data if API fails
    loadPlaceholderData();
    // Still initialize map with default location
    setTimeout(() => {
      initializeMap();
    }, 500);
  }
});

// Fallback placeholder data for when API is not available
function loadPlaceholderData() {
  const placeholderData = {
    current: {
      temp: 24,
      feelsLike: 26,
      humidity: 65,
      windSpeed: 12,
      uvIndex: 6,
      icon: "☀️",
      description: "Sunny",
      location: "Demo City",
    },
    forecast: [
      { date: "Today", icon: "☀️", high: 26, low: 18, desc: "Sunny" },
      {
        date: "Tomorrow",
        icon: "⛅",
        high: 23,
        low: 16,
        desc: "Partly Cloudy",
      },
      { date: "Wednesday", icon: "🌧️", high: 20, low: 14, desc: "Light Rain" },
      {
        date: "Thursday",
        icon: "⛈️",
        high: 22,
        low: 15,
        desc: "Thunderstorms",
      },
      { date: "Friday", icon: "🌤️", high: 25, low: 17, desc: "Mostly Sunny" },
    ],
    alerts: "Unable to connect to weather service",
  };
  updateWeatherDisplay(placeholderData);
}

// Update time every minute
setInterval(function () {
  const now = new Date();
  const timeString = now.toLocaleTimeString();
  // You could add a time display element if desired
}, 60000);
