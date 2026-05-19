import { useEffect, useState, useCallback } from 'react'
import Header from './components/Header'
import WeatherHero from './components/WeatherHero'
import WeatherCards from './components/WeatherCards'
import WeatherChart from './components/Day/WeatherChart'
import WeeklyForecast from './components/Day/WeeklyForecast'
import MoreInfo from './components/Day/MoreInfo'
import News from './components/News'
import SignUpModal from './components/Modal/SignUpModal'
import Footer from './components/Footer'
import { getCoordinates, getCurrentWeather, getForecast } from './api/weather'
import { Container } from './styles/Main.styled'

const DEF_CITIES = ['Kyiv', 'Paris', 'Berlin']

function App() {
  const [city, setCity] = useState('')
  const [weatherList, setWeatherList] = useState([])
  const [weatherChart, setWeatherChart] = useState(null)
  const [cityInfo, setCityInfo] = useState(null)
  const [weeklyForecast, setWeeklyForecast] = useState(null)
  const [openModal, setOpenModal] = useState(false)

  const loadForecast = useCallback(async (cityName) => {
    const coords = await getCoordinates(cityName)
    return getForecast(coords.lat, coords.lon)
  }, [])

  const loadWeatherByCity = useCallback(async (cityName) => {
    const [current, forecast] = await Promise.all([
      getCurrentWeather(cityName),
      loadForecast(cityName),
    ])

    return {
      name: current.name,
      sys: current.sys,
      main: current.main,
      timezone: current.timezone,
      forecast,
    }
  }, [loadForecast])

  // Загрузка городов по умолчанию
  useEffect(() => {
    if (city) return
    Promise.all(DEF_CITIES.map(loadWeatherByCity)).then(setWeatherList)
  }, [])

  useEffect(() => {
    if (!city) return
    loadWeatherByCity(city).then((data) => setWeatherList([data]))
  }, [city, loadWeatherByCity])

  const handleRefresh = useCallback(async (cityName) => {
    const updatedData = await loadWeatherByCity(cityName)
    setWeatherList((prev) =>
      prev.map((card) => (card.name === cityName ? updatedData : card))
    )
  }, [loadWeatherByCity])

  const handleDelete = useCallback((cityName) => {
    setWeatherList((prev) => prev.filter((card) => card.name !== cityName))
  }, [])

  return (
    <>
      <Header setOpenModal={setOpenModal} />

      {openModal && <SignUpModal onClose={() => setOpenModal(false)} />}

      <WeatherHero setCity={setCity} />

      <Container>
        <WeatherCards
          weatherList={weatherList}
          showHourlyForecast={setWeatherChart}
          showCityInfo={setCityInfo}
          showWeeklyForecast={setWeeklyForecast}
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