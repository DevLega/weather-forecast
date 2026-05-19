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

export default function WeatherHero({ setCity }) {

    const [searchInput, setSearchInput] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!searchInput.trim()) return;

        setCity(searchInput);
    };

    const now = new Date();

    const monthYear = new Intl.DateTimeFormat('en-US', {
        month: 'long',
        year: 'numeric',
    }).format(now);

    const dayText = new Intl.DateTimeFormat('en-US', {
        weekday: 'long',
    }).format(now);

    const day = now.getDate();

    const getDaySuffix = (d) => {
        if (d > 3 && d < 21) return 'th';
        switch (d % 10) {
            case 1: return 'st';
            case 2: return 'nd';
            case 3: return 'rd';
            default: return 'th';
        }
    };

    return (
        <HeroContent>
            <HeroTitle>Weather dashboard</HeroTitle>

            <HeroInfo>
                <HeroDescription>Create your personal list of favorite cities and always be aware of the weather.</HeroDescription>

                <HeroDivider />

                <HeroDate>
                    <span>{monthYear}</span>
                    {dayText}, {day}{getDaySuffix(day)}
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
