import React, { useState } from 'react'
import {
  ActionContainer,
  ActionsLeft,
  ActionsSeeMore,
  CardContainer,
  CardForecast,
  CardTemperature,
  CardTime,
  DateContainer,
  DateDivider,
  ForecastContainer,
  LocationContent
} from '../styles/WeatherCard.styled'

import sun from '../assets/sun.svg'

import refresh from '../assets/refresh.svg'
import heart from '../assets/heart.svg'
import deleteIcon from '../assets/deleteIcon.svg'

import filledHeart from '../assets/filledHeart.svg'

export default function WeatherCard({ data, showHourlyForecast, showCityInfo, showWeeklyForecast, onDelete, onRefresh }) {

  const [liked, setLiked] = useState(false);

  const temperature = Math.round(data.main.temp);
  const locationCountry = data.sys.country;
  const locationCity = data.name;
  const nowDate = new Date(Date.now());
  const timezone = data.timezone;

  const localTimeInMS = nowDate.getTime() + (nowDate.getTimezoneOffset() * 60000) + (timezone * 1000);
  const cityDate = new Date(localTimeInMS);

  const time = cityDate.toLocaleTimeString('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false
  });

  const date = cityDate.toLocaleDateString('ru-RU', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  });

  const weekday = cityDate.toLocaleDateString('en-US', {
    weekday: 'long'
  });

  return (
    <CardContainer>

      <LocationContent>
        <p>{locationCity}</p>

        <p>{locationCountry}</p>
      </LocationContent>

      <CardTime>{time}</CardTime>

      <ForecastContainer>
        <CardForecast onClick={() => showHourlyForecast(data.forecast)}>
          <p>Hourly forecast</p>
        </CardForecast>

        <CardForecast onClick={() => showWeeklyForecast(data.forecast)}>
          <p>Weekly forecast</p>
        </CardForecast>
      </ForecastContainer>

      <DateContainer>
        <p>{date}</p>

        <DateDivider />

        <p>{weekday}</p>
      </DateContainer>

      <img src={sun} alt="" />

      <CardTemperature>{temperature}℃</CardTemperature>

      <ActionContainer>

        <ActionsLeft>

          <img
            src={refresh}
            alt="refresh"
            onClick={() => onRefresh(data.name)}
          />

          <img
            src={liked ? filledHeart : heart}
            alt="like"
            onClick={() => setLiked(!liked)}
          />

        </ActionsLeft>

        <ActionsSeeMore onClick={() => showCityInfo(data)}>
          <p>See More</p>
        </ActionsSeeMore>

        <img
          src={deleteIcon}
          alt="delete"
          onClick={() => onDelete(data.name)}
        />

      </ActionContainer>

    </CardContainer>
  )
}
