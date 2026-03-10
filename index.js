const weatherForm = document.querySelector(".weatherForm");
const cityInput = document.querySelector(".cityInput");
const card = document.querySelector(".card");
const apiKey = "b191c68b2b2f1bd19f1eb5a4f4d0028e";

weatherForm.addEventListener("submit", async event => {
    event.preventDefault();
    const city = cityInput.value.trim();

    if (city) {
        try {
            const weatherData = await getWeatherData(city);
            displayWeatherInfo(weatherData);
        } catch (error) {
            const message = error.response?.status === 404 
                ? "City not found. Try again." 
                : "Network error. Check connection.";
            displayError(message);
        }
    } else {
        displayError("Please enter a city.");
    }
});

async function getWeatherData(city) {
    // Axios handles JSON parsing and URL encoding automatically
    const response = await axios.get(`https://api.openweathermap.org/data/2.5/weather`, {
        params: {
            q: city,
            appid: apiKey,
            units: "metric" // Gets Celsius directly from the API
        }
    });
    return response.data;
}

function displayWeatherInfo(data) {
    const { name: city, main: { temp, humidity }, weather: [{ description, id }] } = data;

    card.textContent = "";
    card.style.display = "flex";

    card.innerHTML = `
        <h1 class="cityDisplay">${city}</h1>
        <p class="tempDisplay">${Math.round(temp)}°C</p>
        <p class="humidityDisplay">Humidity: ${humidity}%</p>
        <p class="descDisplay">${description}</p>
        <p class="weatherEmoji">${getWeatherEmoji(id)}</p>
    `;
}

function getWeatherEmoji(weatherId) {
    if (weatherId >= 200 && weatherId < 300) return "⛈️";
    if (weatherId >= 300 && weatherId < 500) return "🌧️";
    if (weatherId >= 500 && weatherId < 600) return "🌦️";
    if (weatherId >= 600 && weatherId < 700) return "❄️";
    if (weatherId >= 700 && weatherId < 800) return "🌫️";
    if (weatherId === 800) return "☀️";
    if (weatherId >= 801 && weatherId < 900) return "☁️";
    return "❓";
}

function displayError(message) {
    card.textContent = "";
    card.style.display = "flex";
    const errorDisplay = document.createElement("p");
    errorDisplay.textContent = message;
    errorDisplay.classList.add("errorDisplay");
    card.appendChild(errorDisplay);
}






const themeToggle = document.getElementById("themeToggle");
const currentTheme = localStorage.getItem("theme");

// 1. Check if a theme was saved previously
if (currentTheme) {
    document.documentElement.setAttribute("data-theme", currentTheme);
    themeToggle.textContent = currentTheme === "dark" ? "☀️ Light Mode" : "🌙 Dark Mode";
}

// 2. Add event listener to toggle
themeToggle.addEventListener("click", () => {
    let theme = document.documentElement.getAttribute("data-theme");
    
    if (theme === "dark") {
        document.documentElement.setAttribute("data-theme", "light");
        localStorage.setItem("theme", "light");
        themeToggle.textContent = "🌙";
    } else {
        document.documentElement.setAttribute("data-theme", "dark");
        localStorage.setItem("theme", "dark");
        themeToggle.textContent = "☀️";
    }
});