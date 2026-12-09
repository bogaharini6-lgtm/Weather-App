
// Sample weather data
const weatherData = {
    "mumbai": {
        city: "Mumbai, India",
        temperature: 32,
        condition: "Sunny",
        icon: "☀️",
        wind: 12,
        humidity: 65
    },

    "delhi": {
        city: "Delhi, India",
        temperature: 28,
        condition: "Cloudy",
        icon: "☁️",
        wind: 10,
        humidity: 55
    },

    "hyderabad": {
        city: "Hyderabad, India",
        temperature: 30,
        condition: "Partly Cloudy",
        icon: "⛅",
        wind: 15,
        humidity: 60
    },

    "bangalore": {
        city: "Bangalore, India",
        temperature: 26,
        condition: "Rainy",
        icon: "🌧️",
        wind: 18,
        humidity: 75
    },

    "chennai": {
        city: "Chennai, India",
        temperature: 34,
        condition: "Sunny",
        icon: "☀️",
        wind: 14,
        humidity: 70
    }
};

// Search form
const searchForm = document.getElementById("search-form");
const cityInput = document.getElementById("city-input");

// Update weather information
function updateWeather(data) {
    document.getElementById("city-name").textContent = data.city;

    document.getElementById("current-temp").textContent =
        data.temperature + "°C";

    document.getElementById("weather-condition").textContent =
        data.condition;

    document.getElementById("current-icon").textContent =
        data.icon;

    document.getElementById("wind-speed").textContent =
        data.wind + " km/h";

    document.getElementById("humidity").textContent =
        data.humidity + "%";
}

// Handle search
searchForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const city = cityInput.value.trim().toLowerCase();

    if (weatherData[city]) {
        updateWeather(weatherData[city]);
    } else {
        alert("Weather data not available for this city. Try Mumbai, Delhi, Hyderabad, Bangalore or Chennai.");
    }
});

// Display current date
const today = new Date();

document.getElementById("current-date").textContent =
    today.toLocaleDateString("en-IN", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    });
