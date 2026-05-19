import styled from "styled-components";

export const CardContainer = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;

    font-family: Montserrat;
    background-color: #E8E8E8;
    width: fit-content;
    border-radius: 20px;

    padding: 15px 30px;
    gap: 15px;

    transition:
        transform 0.3s ease,
        box-shadow 0.3s ease,
        background-color 0.3s ease;

    p,h3,h2 {
        margin: 0;
    }

    &:hover {
        transform: translateY(-6px);
        box-shadow: 0 10px 30px rgba(0,0,0,0.12);
        background-color: #efefef;
    }

    @media (max-width: 768px) {
        padding: 12px 18px;
        gap: 10px;
        border-radius: 16px;
    }

    @media (max-width: 480px) {
        padding: 10px 14px;
        gap: 8px;
    }
`;

export const LocationContent = styled.div`
    display: flex;
    justify-content: space-between;
    width: 100%;
    
    font-weight: 500;
    font-size: 14px;
`

export const CardTime = styled.h3`
    font-weight: 500;
    font-size: clamp(18px, 2vw, 24px);

    transition: color 0.3s ease;

    ${CardContainer}:hover & {
        color: #08bfb9;
    }
`

export const ForecastContainer = styled.div`
    display: flex;
    justify-content: space-between;
    width: 100%;
`

export const CardForecast = styled.div`
    background-color: #FFB36C;
    border-radius: 10px;
    padding: 8px 25px;

    font-weight: 500;
    font-size: 10px;

    cursor: pointer;

    transition:
        transform 0.25s ease,
        background-color 0.25s ease;

    &:hover {
        transform: scale(1.05);
        background-color: #ff9f45;
    }

    &:active {
        transform: scale(0.96);
    }

    @media (max-width: 768px) {
        padding: 6px 18px;
    }

    @media (max-width: 480px) {
        padding: 5px 14px;
    }
`;

export const DateContainer = styled.div`
    font-weight: 500;
    font-size: 14px;

    display: flex;
    gap: 13px;
`

export const DateDivider = styled.div`
    border: 1px solid #000000;
`

export const CardTemperature = styled.h2`
    font-weight: 500;
    font-size: 32px;

    transition:
        transform 0.3s ease,
        color 0.3s ease;

    ${CardContainer}:hover & {
        transform: scale(1.06);
        color: #ff9f45;
    }

    @media (max-width: 768px) {
        font-size: 26px;
    }

    @media (max-width: 480px) {
        font-size: 22px;
    }
`;

export const ActionContainer = styled.div`
    display: flex;
    justify-content: space-between;
    gap: 37px;
    margin-top: 20px;

    img {
        width: 30px;
        height: 30px;

        transition:
            transform 0.25s ease,
            opacity 0.25s ease;
    }

    img:hover {
        transform: scale(1.15) rotate(5deg);
        opacity: 0.8;
    }

    @media (max-width: 768px) {
        img {
            width: 24px;
            height: 24px;
        }
    }

    @media (max-width: 480px) {
        img {
            width: 20px;
            height: 20px;
        }
    }

    * {
        cursor: pointer;
    }
`

export const ActionsLeft = styled.div`
    display: flex;
    gap: 16px;
`

export const ActionsSeeMore = styled.div`
    background-color: #FFB36C;
    border-radius: 10px;
    padding: 8px 25px;

    font-weight: 500;
    font-size: 10px;

    white-space: nowrap;
    cursor: pointer;

    transition:
        background-color 0.25s ease,
        transform 0.25s ease;

    &:hover {
        background-color: #ff9f45;
        transform: translateY(-2px);
    }

    &:active {
        transform: scale(0.95);
    }
`