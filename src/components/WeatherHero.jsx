import React, { useState } from 'react'
import {
    HeroContent,
    HeroTitle,
    HeroInfo,
    HeroDescription,
    HeroDivider,
    HeroDate,
    HeroSearch,
    HeroSearchInput,
    HeroSearchButton
} from '../styles/WeatherHero.styled'
import searchIcon from '../assets/searchIcon.svg'

const getDaySuffix = (d) => {
  if (d > 3 && d < 21) return 'th'
  return ['th', 'st', 'nd', 'rd'][d % 10] ?? 'th'
}

export default function WeatherHero({ setCity }) {
  const [searchInput, setSearchInput] = useState('')

  const { monthYear, dayText, day, suffix } = useMemo(() => {
    const now = new Date()
    const d = now.getDate()
    return {
      monthYear: new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric' }).format(now),
      dayText: new Intl.DateTimeFormat('en-US', { weekday: 'long' }).format(now),
      day: d,
      suffix: getDaySuffix(d),
    }
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (searchInput.trim()) setCity(searchInput.trim())
  }

  return (
    <HeroContent>
      <HeroTitle>Weather dashboard</HeroTitle>
      <HeroInfo>
        <HeroDescription>Create your personal list of favorite cities and always be aware of the weather.</HeroDescription>
        <HeroDivider />
        <HeroDate>
          <span>{monthYear}</span>
          {dayText}, {day}{suffix}
        </HeroDate>
      </HeroInfo>
      <HeroSearch onSubmit={handleSubmit}>
        <HeroSearchInput
          placeholder="Search location..."
          onChange={(e) => setSearchInput(e.target.value)}
          value={searchInput}
        />
        <HeroSearchButton type="submit">
          <img src={searchIcon} alt="" />
        </HeroSearchButton>
      </HeroSearch>
    </HeroContent>
  )
}