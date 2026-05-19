import React from 'react'

import {
  CardMiddle,
  CardsContainer,
  CardText,
  ForecastCard,
  ForecastContainer,
  Title
} from '../../styles/WeeklyForecast.styled'

import light_rain from '../../assets/WeatherIcons/light_rain.svg'
import scattered_clouds from '../../assets/WeatherIcons/scattered_clouds.svg'
import overcast_clouds from '../../assets/WeatherIcons/overcast_clouds.svg'
import few_clouds from '../../assets/WeatherIcons/few_clouds.svg'
import clear_sky from '../../assets/WeatherIcons/clear_sky.svg'

const weatherIcons = {
  'light rain': light_rain,
  'scattered clouds': scattered_clouds,
  'overcast clouds': overcast_clouds,
  'few clouds': few_clouds,
  'clear sky': clear_sky,
}

export default function WeeklyForecast({ data }) {
  const forecastDays = useMemo(() => {
    const grouped = {}

    data.list.forEach(({ dt_txt, weather, main }) => {
      const date = dt_txt.split(' ')[0]
      if (!grouped[date]) {
        grouped[date] = { temps: [], weather: weather[0].description, icon: weather[0].description }
      }
      grouped[date].temps.push(main.temp)
    })

    return Object.entries(grouped).slice(0, 7)
  }, [data.list])

  return (
    <ForecastContainer>
      <CardsContainer>
        <Title>8-day forecast</Title>
        {forecastDays.map(([date, day]) => {
          const minTemp = Math.min(...day.temps)
          const maxTemp = Math.max(...day.temps)
          const formattedDate = new Date(date).toLocaleDateString('en-US', {
            weekday: 'short', month: 'short', day: 'numeric'
          })

          return (
            <ForecastCard key={date}>
              <CardText>{formattedDate}</CardText>
              <CardMiddle>
                <img src={weatherIcons[day.icon] ?? clear_sky} alt={day.icon} />
                <CardText>{Math.round(maxTemp)}/{Math.round(minTemp)}℃</CardText>
              </CardMiddle>
              <CardText style={{ justifySelf: 'end' }}>{day.weather}</CardText>
            </ForecastCard>
          )
        })}
      </CardsContainer>
    </ForecastContainer>
  )
}
