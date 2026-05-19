import styled from "styled-components";

export const InfoContainer = styled.div`
  width: 100%;
  background-color: #E8E8E8;
  border-radius: 20px;
  padding: 40px 77px;
  margin: 80px 0;

  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
`

export const InfoCard = styled.div`
  background-color: #D9D9D9;
  border-radius: 10px;
  padding: 20px 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;

  h3 {
    font-family: Montserrat;
    font-weight: 500;
    font-size: 16px;
    margin-block: 0
  }

  h2 {
    font-family: Montserrat;
    font-weight: 500;
    font-size: 32px;
    margin-block: 0
  }

  img {
    margin-top: 23px;
    width: 85px;
    height: 85px;
  }
`