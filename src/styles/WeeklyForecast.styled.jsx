import styled from "styled-components";

export const ForecastContainer = styled.div`
    width: 100%;
    background-color: #E8E8E8;
    border-radius: 20px;

    padding: 20px 70px;
    margin: 80px 0;
    display: flex;
    flex-direction: column;
`

export const Title = styled.h3`
    font-family: Montserrat;
    font-weight: 600;
    font-size: 16px;
`

export const CardsContainer = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 10px;  
`

export const ForecastCard = styled.li`
    background-color: #D9D9D9;
    border-radius: 10px;

    display: grid;
    grid-template-columns: 1fr auto 1fr;

    align-items: center;

    padding: 0 50px;
`

export const CardText = styled.p`
    font-family: Montserrat;
    font-weight: 500;
    font-size: 16px;
`

export const CardMiddle = styled.div`
    display: flex;
    align-items: center;
    gap: 13px;
    justify-self: center;

    img {
        width: 45px;
        height: 45px;
    }
`