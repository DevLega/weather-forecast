import styled from "styled-components";
import { theme } from "../styles/theme";

const { colors, fonts, radius, spacing, bp } = theme;

export const ForecastContainer = styled.div`
  width: 100%;
  background: ${colors.bg};
  border-radius: ${radius.lg};
  padding: 20px 70px;
  margin: ${spacing.xl} 0;

  @media (max-width: ${bp.md}) { padding: 20px 24px; }
  @media (max-width: ${bp.sm}) { padding: 16px 14px; }
`;

export const Title = styled.h3`
  font-family: ${fonts.main};
  font-weight: 600;
  font-size: 16px;
  margin: 0 0 16px;
`;

export const CardsContainer = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 10px;
  list-style: none;
  padding: 0;
  margin: 0;
`;

export const ForecastCard = styled.li`
  background: ${colors.bgDark};
  border-radius: ${radius.sm};
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  padding: 0 50px;
  transition: transform 0.2s ease, box-shadow 0.2s ease;

  &:hover {
    transform: translateX(4px);
    box-shadow: 0 4px 12px rgba(0,0,0,0.07);
  }

  @media (max-width: ${bp.md}) { padding: 0 20px; }
  @media (max-width: ${bp.sm}) {
    grid-template-columns: 1fr auto;
    grid-template-rows: auto auto;
    padding: 8px 14px;
    gap: 4px;
  }
`;

export const CardText = styled.p`
  font-family: ${fonts.main};
  font-weight: 500;
  font-size: clamp(13px, 1.5vw, 16px);
  margin: 0;
`;

export const CardMiddle = styled.div`
  display: flex;
  align-items: center;
  gap: 13px;
  justify-self: center;

  img { width: 45px; height: 45px; }

  @media (max-width: ${bp.sm}) { img { width: 32px; height: 32px; } }
`;
