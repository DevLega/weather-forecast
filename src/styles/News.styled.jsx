import styled from "styled-components";

export const NewsContainer = styled.div`
    margin: 80px 0;
`

export const Title = styled.h3`
    font-family: Montserrat;
    font-weight: 500;
    font-size: 20px;
`

export const NewsFeed = styled.div`
    display: grid;
    grid-template-columns: repeat(4, 1fr);

    @media (max-width: 1200px) {
        grid-template-columns: repeat(2, 1fr);
    }

    @media (max-width: 700px) {
        grid-template-columns: 1fr;
    }
`

export const Card = styled.div`
    
    p {
        font-family: Montserrat;
        font-weight: 500;
        font-size: 16px;
    }
    
    img { 
        width: 270px;
    }
`

export const SeeMore = styled.button`
    background-color: #FFB36C;
    border-radius: 10px;
    padding: 10px 30px;
    border: none;
    cursor: pointer;

    font-family: Montserrat;
    font-weight: 500;
    font-size: 16px;
`