class WeatherService {
  async getWeather(city) {
    const url = `${CONFIG.BASE_URL}/weather?q=${city}&units=metric&appid=${CONFIG.API_KEY}`;
    const res = await fetch(url);

    if (!res.ok) {
      throw new Error('City not found');
    }
    return await res.json();
  }

  async getForecast(city) {
    const url = `${CONFIG.BASE_URL}/forecast?q=${city}&units=metric&appid=${CONFIG.API_KEY}`;
    const res = await fetch(url);

    if (!res.ok) {
      throw new Error('Forecast error');
    }
    return await res.json();
  }
}
