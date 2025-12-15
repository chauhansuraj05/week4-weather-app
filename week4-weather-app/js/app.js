const service = new WeatherService();
const ui = new UI();

const searchBtn = document.getElementById('searchBtn');
const cityInput = document.getElementById('cityInput');

searchBtn.addEventListener('click', () => {
  const city = cityInput.value.trim();

  if (city === '') {
    ui.showError('Please enter city name');
    return;
  }
  fetchWeather(city);
});

async function fetchWeather(city) {
  ui.showLoading();

  try {
    const weather = await service.getWeather(city);
    const forecast = await service.getForecast(city);

    ui.showWeather(weather);
    ui.showForecast(forecast);

    Storage.saveCity(city);
  } catch (err) {
    ui.showError('City not found or API error');
  }
}

window.onload = () => {
  const savedCity = Storage.getCity();
  if (savedCity) {
    cityInput.value = savedCity;
    fetchWeather(savedCity);
  }
};
