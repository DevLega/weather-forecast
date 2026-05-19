const API_KEY = "c49cf914070404dd9409ef12b75aa972";
const BASE_URL = "https://api.openweathermap.org/data/2.5";
const GEO_URL = "https://api.openweathermap.org/geo/1.0";

export async function getCoordinates(city) {
  const res = await fetch(
    `${GEO_URL}/direct?q=${city}&limit=1&appid=${API_KEY}`
  );
  const data = await res.json();
  return data[0];
}

export async function getCurrentWeather(city) {
  const res = await fetch(
    `${BASE_URL}/weather?q=${city}&units=metric&appid=${API_KEY}`
  );
  return res.json();
}

export async function getForecast(lat, lon) {
  const res = await fetch(
    `${BASE_URL}/forecast?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`
  );
  return res.json();
}