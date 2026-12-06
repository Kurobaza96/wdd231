// SELECT HTML ELEMENTS

const currentTemp = document.querySelector("#current-temp");
const weatherIcon = document.querySelector("#weather-icon");
const weatherDescription = document.querySelector("#weather-description");
const weatherStatus = document.querySelector("#weather-status");
const forecastContainer = document.querySelector("#forecast");


// API INFORMATION

const apiKey = "4eefd591cc6ace398b560d2d26c03c1e";

const lat = 14.6349;
const lon = -90.5069;

const weatherURL = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`;

const forecastURL = `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`;

const timeZone = "America/Guatemala";


// GET CURRENT WEATHER

async function getWeather() {

    try {

        const response = await fetch(weatherURL);

        if (response.ok) {

            const data = await response.json();

            displayWeather(data);

        } else {

            throw new Error("Weather data could not be loaded.");

        }

    } catch (error) {

        console.error(error);

        weatherStatus.textContent = "Weather information unavailable.";

    }

}


// DISPLAY CURRENT WEATHER

function displayWeather(data) {

    currentTemp.textContent = `${Math.round(data.main.temp)}°C`;

    weatherDescription.textContent = data.weather[0].description;

    const icon = data.weather[0].icon;

    const iconURL = `https://openweathermap.org/img/wn/${icon}@2x.png`;

    weatherIcon.setAttribute("src", iconURL);

    weatherIcon.setAttribute("alt", data.weather[0].description);

    weatherIcon.hidden = false;

    weatherStatus.hidden = true;

}


// GET WEATHER FORECAST

async function getForecast() {

    try {

        const response = await fetch(forecastURL);

        if (response.ok) {

            const data = await response.json();

            displayForecast(data);

        } else {

            throw new Error("Forecast data could not be loaded.");

        }

    } catch (error) {

        console.error(error);

        forecastContainer.textContent = "Forecast unavailable.";

    }

}


// DISPLAY THREE-DAY FORECAST

function displayForecast(data) {

    forecastContainer.innerHTML = "";

    const today = new Date().toLocaleDateString("en-CA", {
        timeZone: timeZone
    });

    let days = 0;

    for (const item of data.list) {

        const date = new Date(item.dt * 1000);

        const forecastDate = date.toLocaleDateString("en-CA", {
            timeZone: timeZone
        });

        const hour = date.toLocaleString("en-GB", {
            hour: "2-digit",
            hourCycle: "h23",
            timeZone: timeZone
        });

        if (forecastDate !== today && hour === "12" && days < 3) {

            const day = date.toLocaleDateString("en-US", {
                weekday: "long",
                timeZone: timeZone
            });

            const temperature = Math.round(item.main.temp);

            const forecastDay = document.createElement("div");

            forecastDay.classList.add("forecast-day");

            forecastDay.innerHTML = `
                <span>${day} (Noon)</span>
                <strong>${temperature}°C</strong>
            `;

            forecastContainer.appendChild(forecastDay);

            days++;

        }

    }

    if (days === 0) {

        forecastContainer.textContent = "Forecast unavailable.";

    }

}


// CALL FUNCTIONS

getWeather();
getForecast();