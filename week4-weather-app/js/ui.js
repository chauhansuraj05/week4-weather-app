class UI {
  constructor() {
    this.weatherBox = document.getElementById('weatherBox');
    this.forecastBox = document.getElementById('forecastBox');
  }

  showLoading() {
    this.weatherBox.innerHTML = 'Loading...';
    this.forecastBox.innerHTML = '';
  }

  showError(msg) {
    this.weatherBox.innerHTML = `<p class="error">${msg}</p>`;
  }

  showWeather(data) {
    this.weatherBox.innerHTML = `
            <div class="weather-card">
                <h2>
                    <img src="assets/icons/location.png" class="icon">
                    ${data.name}, ${data.sys.country}
                </h2>

                <div class="row">
                    <img src="assets/icons/time.png" class="icon">
                    Last Updated: ${new Date().toLocaleString()}
                </div>

                <div class="row">
                    <img src="assets/icons/temperature.png" class="icon">
                    Temperature: ${Math.round(data.main.temp)} °C
                </div>

                <div class="row">
                    <img src="assets/icons/clouds.png" class="icon">
                    Conditions: ${data.weather[0].description}
                </div>

                <div class="row">
                    <img src="assets/icons/humidity.png" class="icon">
                    Humidity: ${data.main.humidity}%
                </div>

                <div class="row">
                    <img src="assets/icons/wind.png" class="icon">
                    Wind: ${data.wind.speed} km/h
                </div>

                <div class="row">
                    <img src="assets/icons/pressure.png" class="icon">
                    Pressure: ${data.main.pressure} hPa
                </div>
            </div>
        `;
  }

  showForecast(data) {
    let html = '<h3>5-Day Forecast</h3>';

    data.list
      .filter((_, i) => i % 8 === 0)
      .forEach((item) => {
        html += `
                <div class="row">
                    <img src="assets/icons/sun.png" class="icon">
                    ${new Date(item.dt * 1000).toDateString()}
                    : ${Math.round(item.main.temp_max)}° / ${Math.round(
          item.main.temp_min
        )}°
                </div>
            `;
      });

    this.forecastBox.innerHTML = html;
  }
}
