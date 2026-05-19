import React from 'react'
import { CardsContainer } from '../styles/WeatherCards.styled'
import WeatherCard from './WeatherCard'

export default function WeatherCards({ weatherList, showHourlyForecast, showCityInfo, showWeeklyForecast, onDelete, onRefresh }) {
    if (!weatherList || weatherList.length === 0) return null;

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
    );
}