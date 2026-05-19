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

export default function WeeklyForecast({ data }) {

  const groupedDays = {}

  console.log(data)

  data.list.forEach((item) => {
    const date = item.dt_txt.split(' ')[0]

    if (!groupedDays[date]) {
      groupedDays[date] = {
        temps: [],
        weather: item.weather[0].description,
        icon: item.weather[0].description
      }
    }

    groupedDays[date].temps.push(item.main.temp)
  })

  const forecastDays = Object.entries(groupedDays).slice(0, 7)

  const weatherIcons = {
    'light rain': light_rain,
    'scattered clouds': scattered_clouds,
    'overcast clouds': overcast_clouds,
    'few clouds': few_clouds,
    'clear sky': clear_sky
  }

  return (
    <ForecastContainer>
      <CardsContainer>
        <Title>8-day forecast</Title>

        {forecastDays.map(([date, day]) => {
          const minTemp = Math.min(...day.temps)
          const maxTemp = Math.max(...day.temps)

          const formattedDate = new Date(date).toLocaleDateString('en-US', {
            weekday: 'short',
            month: 'short',
            day: 'numeric'
          })

          return (
            <ForecastCard key={date}>
              <CardText>{formattedDate}</CardText>

              <CardMiddle>
                <img
                  src={weatherIcons[day.icon] || clear_sky}
                  alt=""
                />

                <CardText>
                  {Math.round(maxTemp)}/{Math.round(minTemp)}℃
                </CardText>
              </CardMiddle>

              <CardText style={{ justifySelf: 'end' }}>
                {day.weather}
              </CardText>
            </ForecastCard>
          )
        })}
      </CardsContainer>
    </ForecastContainer>
  )
}