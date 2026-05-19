import React from 'react'
import { InfoCard, InfoContainer } from '../../styles/MoreInfo.styled'

import temperatureIcon from "../../assets/InfoIcons/temperature.svg"
import pressureIcon from "../../assets/InfoIcons/pressure.svg"
import windIcon from "../../assets/InfoIcons/wind.svg"
import humidityIcon from "../../assets/InfoIcons/humidity.svg"
import visibilityIcon from "../../assets/InfoIcons/visibility.svg"

export default function MoreInfo({ data }) {
  const info = useMemo(() => data.forecast.list[0], [data.forecast])

  return (
    <InfoContainer>
      <InfoCard>
        <h3>Feels like</h3>
        <h2>{Math.round(info.main.feels_like)}℃</h2>
        <img src={temperatureIcon} alt="" />
      </InfoCard>
      <InfoCard style={{ gap: '15px' }}>
        <h3>Min ℃</h3>
        <h2>{Math.round(info.main.temp_min)}℃</h2>
        <h3>Max ℃</h3>
        <h2>{Math.round(info.main.temp_max)}℃</h2>
      </InfoCard>
      <InfoCard>
        <h3>Humidity</h3>
        <h2>{info.main.humidity}%</h2>
        <img src={humidityIcon} alt="" />
      </InfoCard>
      <InfoCard>
        <h3>Pressure</h3>
        <h2>{info.main.pressure} hPa</h2>
        <img src={pressureIcon} alt="" />
      </InfoCard>
      <InfoCard>
        <h3>Wind speed</h3>
        <h2>{info.wind.speed} m/s</h2>
        <img src={windIcon} alt="" />
      </InfoCard>
      <InfoCard>
        <h3>Visibility</h3>
        <h2>{(info.visibility / 1000).toFixed(1)} km</h2>
        <img src={visibilityIcon} alt="" />
      </InfoCard>
    </InfoContainer>
  )
}