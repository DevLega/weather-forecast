import { useEffect, useState } from 'react'
import Header from './components/Header'
import WeatherHero from './components/WeatherHero'
import WeatherCard from './components/WeatherCard'
import Footer from './components/Footer'
import WeatherChart from './components/Day/WeatherChart'
import WeatherCards from './components/WeatherCards'

import { getCoordinates, getCurrentWeather, getForecast } from "./api/weather";
import WeeklyForecast from './components/Day/WeeklyForecast'
import { Container } from './styles/Main.styled'
import MoreInfo from './components/Day/MoreInfo'
import News from './components/News'
import SignUpModal from './components/Modal/SignUpModal'

function App() {
  const [city, setCity] = useState("");
  const [weatherList, setWeatherList] = useState([]);
  const [weatherChart, setWeatherChart] = useState(null)
  const [cityInfo, setCityInfo] = useState(null)
  const [weeklyForecast, setWeeklyForecast] = useState(null)

  const [openModal, setOpenModal] = useState(false);

  const DEF_CITIES = ["Kyiv", "Paris", "Berlin"];

  async function loadWeatherByCity(cityName) {
    const current = await getCurrentWeather(cityName);
    const forecast = await loadForecast(cityName);

    return {
      name: current.name,
      sys: current.sys,
      main: current.main,
      timezone: current.timezone,
      forecast: forecast
    };
  }

  async function loadForecast(city) {
    const coords = await getCoordinates(city);
    const forecast = await getForecast(coords.lat, coords.lon)

    return forecast;
  }

  useEffect(() => {
    if (city) return;

    async function loadDefaults() {
      const data = await Promise.all(
        DEF_CITIES.map((c) => loadWeatherByCity(c))
      );

      setWeatherList(data);
    }

    loadDefaults();
  }, []);

  useEffect(() => {
    if (!city) return;

    async function loadCity() {
      const data = await loadWeatherByCity(city);
      setWeatherList([data]);
    }

    loadCity();
  }, [city]);

  const showHourlyForecast = (forecast) => {
    setWeatherChart(forecast)
  }

  const showCityInfo = (data) => {
    setCityInfo(data)
  }

  const showWeeklyForecast = (data) => {
    setWeeklyForecast(data)
  }

  const handleDelete = (cityName) => {
    setWeatherList(prev =>
      prev.filter(card => card.name !== cityName)
    );
  };

  const handleRefresh = async (cityName) => {
    const updatedData = await loadWeatherByCity(cityName);

    setWeatherList(prev =>
      prev.map(card =>
        card.name === cityName
          ? updatedData
          : card
      )
    );
  };

  return (
    <>
      <Header setOpenModal={setOpenModal} />

      {openModal && (
        <SignUpModal onClose={() => setOpenModal(false)} />
      )}

      <WeatherHero setCity={setCity} />

      <Container>

        <WeatherCards
          weatherList={weatherList}
          showHourlyForecast={showHourlyForecast}
          showCityInfo={showCityInfo}
          showWeeklyForecast={showWeeklyForecast}
          onDelete={handleDelete}
          onRefresh={handleRefresh}
        />

        {cityInfo && <MoreInfo data={cityInfo} />}
        {weatherChart && <WeatherChart forecast={weatherChart} />}
        {weeklyForecast && <WeeklyForecast data={weeklyForecast} />}

        <News />

      </Container>

      <Footer />
    </>
  )
}

export default App
