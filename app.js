// Your OpenWeatherMap API Key
const API_KEY = '96babe190c7c11eb2609cdcc7393538e';
const API_URL = 'https://api.openweathermap.org/data/2.5/weather';

// ==============================
// 1️⃣ Constructor
// ==============================
function WeatherApp() {
    // Store DOM references (query only once)
    this.searchInput = document.getElementById('city-input');
    this.searchButton = document.getElementById('search-btn');
    this.weatherDisplay = document.getElementById('weather-display');
}

// ==============================
// 2️⃣ Init Method
// ==============================
WeatherApp.prototype.init = function () {
    this.showWelcomeMessage();

    // Bind ensures "this" refers to WeatherApp
    this.searchButton.addEventListener(
        'click',
        this.handleSearch.bind(this)
    );
};

// ==============================
// 3️⃣ Welcome Message
// ==============================
WeatherApp.prototype.showWelcomeMessage = function () {
    this.weatherDisplay.innerHTML =
        '<p class="loading">Welcome! Search for a city to see the weather.</p>';
};

// ==============================
// 4️⃣ Handle Search
// ==============================
WeatherApp.prototype.handleSearch = function () {
    const city = this.searchInput.value.trim();

    if (city === '') {
        this.showError('Please enter a city name.');
        return;
    }

    this.getWeather(city);
};

// ==============================
// 5️⃣ Get Weather (API Call)
// ==============================
WeatherApp.prototype.getWeather = function (city) {
    const url = `${API_URL}?q=${city}&appid=${API_KEY}&units=metric`;

    this.showLoading();

    axios.get(url)
        .then(function (response) {
            this.displayWeather(response.data);
        }.bind(this)) // bind again for axios callback
        .catch(function () {
            this.showError('Could not fetch weather data. Please try again.');
        }.bind(this));
};

// ==============================
// 6️⃣ Display Weather
// ==============================
WeatherApp.prototype.displayWeather = function (data) {
    const cityName = data.name;
    const temperature = Math.round(data.main.temp);
    const description = data.weather[0].description;
    const icon = data.weather[0].icon;
    const iconUrl = `https://openweathermap.org/img/wn/${icon}@2x.png`;

    const weatherHTML = `
        <div class="weather-info">
            <h2 class="city-name">${cityName}</h2>
            <img src="${iconUrl}" alt="${description}" class="weather-icon">
            <div class="temperature">${temperature}°C</div>
            <p class="description">${description}</p>
        </div>
    `;

    this.weatherDisplay.innerHTML = weatherHTML;
};

// ==============================
// 7️⃣ Show Loading
// ==============================
WeatherApp.prototype.showLoading = function () {
    this.weatherDisplay.innerHTML =
        '<p class="loading">Loading weather data...</p>';
};

// ==============================
// 8️⃣ Show Error
// ==============================
WeatherApp.prototype.showError = function (message) {
    this.weatherDisplay.innerHTML =
        `<p class="loading">${message}</p>`;
};

// ==============================
// 9️⃣ Initialize App
// ==============================
const app = new WeatherApp();
app.init();
