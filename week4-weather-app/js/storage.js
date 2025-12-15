class Storage {
  static saveCity(city) {
    localStorage.setItem('city', city);
  }

  static getCity() {
    return localStorage.getItem('city');
  }
}
