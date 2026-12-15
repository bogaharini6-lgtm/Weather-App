
// STEP 1: Helper function to get dates
function getDateOffset(days) {
    const date = new Date();
    date.setDate(date.getDate() + days);
    return date.toISOString().split("T")[0];
}

// STEP 2: Sample weather data
const sampleWeather = {
    current: {
        city: "Mumbai, India",
        temperature: 32,
        condition: "sunny",
        wind: 12,
        humidity: 65
    },

    daily: [
        { date: getDateOffset(1), condition: "sunny", max: 33, min: 25 },
        { date: getDateOffset(2), condition: "cloudy", max: 31, min: 24 },
        { date: getDateOffset(3), condition: "rain", max: 28, min: 23 },
        { date: getDateOffset(4), condition: "cloudy", max: 29, min: 24 },
        { date: getDateOffset(5), condition: "sunny", max: 34, min: 26 },
        { date: getDateOffset(6), condition: "cloudy", max: 32, min: 25 },
        { date: getDateOffset(7), condition: "rain", max: 27, min: 22 }
    ]
};

// STEP 3: Temperature unit
let unit = "C";

// Convert Celsius to Fahrenheit
function toFahrenheit(c) {
    return Math.round((c * 9 / 5) + 32);
}

// Display temperature in selected unit
function formatTemperature(celsius) {
    const temperature = unit === "C"
        ? celsius
        : toFahrenheit(celsius);

    return `${temperature}°${unit}`;
}

// STEP 4: Get weather emoji
function getWeatherEmoji(condition) {
    const emojis = {
        sunny: "☀️",
        cloudy: "☁️",
        rain: "🌧️",
        "partly cloudy": "⛅"
    };

    return emojis[condition.toLowerCase()] || "🌤️";
}

// STEP 5: Render current weather
function renderCurrent(data) {
    document.getElementById("city-name").textContent = data.city;

    document.getElementById("current-date").textContent =
        new Date().toLocaleDateString("en-IN", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric"
        });

    document.getElementById("current-temp").textContent =
        formatTemperature(data.temperature);

    document.getElementById("weather-condition").textContent =
        data.condition;

    document.getElementById("current-icon").textContent =
        getWeatherEmoji(data.condition);

    document.getElementById("wind-speed").textContent =
        data.wind + " km/h";

    document.getElementById("humidity").textContent =
        data.humidity + "%";
}

// STEP 6: Render seven-day forecast
function renderForecast(days) {
    const forecastContainer =
        document.getElementById("forecast-container");

    forecastContainer.innerHTML = days.map(day => {
        const weekday = new Date(day.date + "T12:00:00")
            .toLocaleDateString("en-IN", {
                weekday: "short"
            });

        return `
            <div class="forecast-card">
                <h3>${weekday}</h3>
                <span>${getWeatherEmoji(day.condition)}</span>
                <p>${formatTemperature(day.max)}</p>
                <small>${formatTemperature(day.min)}</small>
            </div>
        `;
    }).join("");
}

// STEP 7: Render complete dashboard
function renderDashboard() {
    renderCurrent(sampleWeather.current);
    renderForecast(sampleWeather.daily);

    document.getElementById("unit-toggle").textContent =
        unit === "C" ? "Show °F" : "Show °C";
}

// STEP 8: Celsius / Fahrenheit toggle
const unitToggle = document.getElementById("unit-toggle");

unitToggle.addEventListener("click", function() {
    unit = unit === "C" ? "F" : "C";
    renderDashboard();
});

// STEP 9: City search
const searchForm = document.getElementById("search-form");
const cityInput = document.getElementById("city-input");
const searchMessage = document.getElementById("search-message");

searchForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const city = cityInput.value.trim();

    if (city === "") {
        searchMessage.textContent = "Please enter a city name!";
        return;
    }

    const formattedCity = city
        .split(" ")
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");

    sampleWeather.current.city = formattedCity;

    searchMessage.textContent = "";

    renderDashboard();
});

// STEP 10: Initial dashboard display
renderDashboard();
