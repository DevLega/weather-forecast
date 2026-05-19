import React, { memo } from 'react'
import { CardsContainer } from '../styles/WeatherCards.styled'
import WeatherCard from './WeatherCard'

const WeatherCards = memo(function WeatherCards({ weatherList, showHourlyForecast, showCityInfo, showWeeklyForecast, onDelete, onRefresh }) {
  if (!weatherList?.length) return null

  return (
    <CardsContainer>
      {weatherList.map((data) => (
        <WeatherCard
          key={data.name}
          data={data}
          showHourlyForecast={showHourlyForecast}
          showCityInfo={showCityInfo}
          showWeeklyForecast={showWeeklyForecast}
          onDelete={onDelete}
          onRefresh={onRefresh}
        />
      ))}
    </CardsContainer>
  )
})

export default WeatherCards