// --- CONFIGURATION ---
const apiKey = "1c6690379dce3ad29bd7426fa840ec69"; // 🔴 Replace with your OpenWeatherMap API Key
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

// --- SELECTORS ---
const searchInput = document.getElementById("search-input");
const searchBtn = document.getElementById("search-btn");
const weatherIcon = document.getElementById("weather-icon");
const temperature = document.getElementById("temperature");
const cityName = document.getElementById("city-name");
const description = document.getElementById("description");
const humidity = document.getElementById("humidity");
const windSpeed = document.getElementById("wind-speed");
const errorMessage = document.getElementById("error-message");
const weatherContent = document.getElementById("weather-content");

// --- MAIN FUNCTION ---
async function checkWeather(city) {
    if (!city) return;

    try {
        // Fetch Data
        const response = await fetch(apiUrl + city + `&appid=${apiKey}`);

        // Handle 404 (City not found)
        if (response.status === 404) {
            errorMessage.style.display = "block";
            weatherContent.style.opacity = "0.3"; // Dim the content
            return;
        }

        const data = await response.json();

        // If success:
        errorMessage.style.display = "none";
        weatherContent.style.opacity = "1";

        // Update Text Content
        cityName.innerHTML = data.name;
        temperature.innerHTML = Math.round(data.main.temp) + "°";
        description.innerHTML = data.weather[0].description;
        humidity.innerHTML = data.main.humidity + "%";
        windSpeed.innerHTML = data.wind.speed + " km/h";

        // Update Icons (Using Phosphor Icon Classes)
        updateIcon(data.weather[0].main);

    } catch (error) {
        console.error("Error fetching weather data:", error);
    }
}

// --- ICON LOGIC (NO EMOJIS) ---
function updateIcon(condition) {
    // Reset classes, keep base 'ph' class
    weatherIcon.className = "ph";
    
    // Map API conditions to Phosphor Icons
    switch (condition.toLowerCase()) {
        case "clouds":
            weatherIcon.classList.add("ph-cloud");
            break;
        case "clear":
            weatherIcon.classList.add("ph-sun");
            break;
        case "rain":
            weatherIcon.classList.add("ph-cloud-rain");
            break;
        case "drizzle":
            weatherIcon.classList.add("ph-cloud-drizzle");
            break;
        case "mist":
        case "haze":
        case "fog":
            weatherIcon.classList.add("ph-cloud-fog");
            break;
        case "snow":
            weatherIcon.classList.add("ph-snowflake");
            break;
        case "thunderstorm":
            weatherIcon.classList.add("ph-cloud-lightning");
            break;
        default:
            weatherIcon.classList.add("ph-cloud-sun"); // Default icon
            break;
    }
}

// --- EVENT LISTENERS ---
searchBtn.addEventListener("click", () => {
    checkWeather(searchInput.value);
});

searchInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        checkWeather(searchInput.value);
    }
});

// Initialize with a default city (Optional)
checkWeather("Pune");