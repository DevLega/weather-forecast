import styled from "styled-components"
import bg from '../assets/Hero.png'

export const HeroContent = styled.section`
    background-image: url(${bg});
    background-size: cover;
    background-position: center;
    width: 100%;

    color: #FFFFFF;
    font-family: Montserrat;
    text-align: center;

    padding: 100px 0;
`

export const HeroTitle = styled.h1`
    font-weight: 600;
    font-size: 40px;
`

export const HeroInfo = styled.div`
    margin: 80px;
    display: flex;
    justify-content: center;
    gap: 52px;
`

export const HeroDescription = styled.p`
    font-weight: 500;
    font-style: Medium;
    font-size: 24px;

    text-align: right;
    max-width: 400px;
`

export const HeroDivider = styled.div`
    border: 3px solid #FFFFFF;
`

export const HeroDate = styled.p`
    text-align: left;
    display: flex;
    flex-direction: column;

    font-weight: 500;
    font-style: Medium;
    font-size: 24px;
`

export const HeroSearch = styled.form`
    display: flex;
    justify-content: center;

    transition: transform 0.3s ease;

    &:focus-within {
        transform: translateY(-2px);
    }
`

export const HeroSearchInput = styled.input`
    background-color: #D9D9D9;
    border-radius: 10px 0 0 10px;
    border: 0;

    padding: 13px 430px 12px 29px;

    font-family: Montserrat;
    font-size: 16px;

    outline: none;

    transition:
        background-color 0.3s ease,
        box-shadow 0.3s ease,
        transform 0.3s ease;

    &::placeholder {
        transition: opacity 0.3s ease;
    }

    &:focus {
        background-color: #f1f1f1;
        box-shadow: 0 0 20px rgba(255, 255, 255, 0.25);
        transform: scale(1.01);
    }

    &:focus::placeholder {
        opacity: 0.5;
    }
`

export const HeroSearchButton = styled.button`
    background-color: #FFB36C;

    border: 2px solid #000000;
    border-top: 0;
    border-bottom: 0;
    border-right: 0;

    border-radius: 0 10px 10px 0;

    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;

    padding: 10px;

    transition:
        background-color 0.25s ease,
        transform 0.2s ease;

    &:hover {
        background-color: #ff9f45;
    }

    &:active {
        transform: scale(0.93);
    }

    img {
        height: 25px;
        width: 25px;

        transition: transform 0.3s ease;
    }

    &:hover img {
        transform: rotate(8deg) scale(1);
    }
`