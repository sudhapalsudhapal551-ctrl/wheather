
const API_KEY = "YOUR_API_KEY";

let searchForm = document.getElementById("searchForm");
let cityInput = document.getElementById("cityInput");
let searchBtn = document.getElementById("searchBtn");
let message = document.getElementById("message");
let weatherCard = document.getElementById("weatherCard");

searchForm.addEventListener("submit", function (event) {
    event.preventDefault();

    let city = cityInput.value.trim();

    if (city === "") {
        message.textContent = "Please enter a city name.";
        weatherCard.classList.add("hidden");
        return;
    }

    getWeather(city);
});

async function getWeather(city) {
    searchBtn.disabled = true;
    searchBtn.textContent = "Loading...";
    message.textContent = "Fetching weather data...";
    weatherCard.classList.add("hidden");

    try {
        let url =
            `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`;

        let response = await fetch(url);
        let data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Weather data not found.");
        }

        document.getElementById("cityName").textContent =
            `${data.name}, ${data.sys.country}`;

        document.getElementById("date").textContent =
            new Date().toLocaleDateString("en-IN", {
                weekday: "long",
                day: "numeric",
                month: "long",
                year: "numeric"
            });

        document.getElementById("temperature").textContent =
            Math.round(data.main.temp);

        document.getElementById("feelsLike").textContent =
            Math.round(data.main.feels_like);

        document.getElementById("description").textContent =
            data.weather[0].description;

        document.getElementById("humidity").textContent =
            data.main.humidity + "%";

        document.getElementById("wind").textContent =
            (data.wind.speed * 3.6).toFixed(1) + " km/h";

        document.getElementById("pressure").textContent =
            data.main.pressure + " hPa";

        document.getElementById("visibility").textContent =
            (data.visibility / 1000).toFixed(1) + " km";

        let iconCode = data.weather[0].icon;

        document.getElementById("weatherIcon").textContent =
            getWeatherIcon(iconCode);

        weatherCard.classList.remove("hidden");
        message.textContent = "Weather updated successfully.";

    } catch (error) {
        message.textContent =
            error.message === "Failed to fetch"
                ? "Network error. Please check your internet connection."
                : error.message === "city not found"
                    ? "City not found. Please enter a valid city name."
                    : error.message;

        weatherCard.classList.add("hidden");

    } finally {
        searchBtn.disabled = false;
        searchBtn.textContent = "Search";
    }
}

function getWeatherIcon(code) {
    if (code.startsWith("01")) return "☀️";
    if (code.startsWith("02")) return "🌤️";
    if (code.startsWith("03")) return "☁️";
    if (code.startsWith("04")) return "🌥️";
    if (code.startsWith("09")) return "🌧️";
    if (code.startsWith("10")) return "🌦️";
    if (code.startsWith("11")) return "⛈️";
    if (code.startsWith("13")) return "❄️";
    if (code.startsWith("50")) return "🌫️";

    return "🌡️";
}
