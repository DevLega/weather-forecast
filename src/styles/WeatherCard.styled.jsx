import styled from "styled-components";
import { theme } from "../styles/theme";

const { colors, fonts, radius, spacing, transition, bp } = theme;

export const CardContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  font-family: ${fonts.main};
  background: ${colors.bg};
  width: 100%;
  border-radius: ${radius.lg};
  padding: 15px 30px;
  gap: 15px;
  transition: transform ${transition.normal}, box-shadow ${transition.normal}, background ${transition.normal};

  p, h3, h2 { margin: 0; }

  &:hover {
    transform: translateY(-6px);
    box-shadow: 0 10px 30px rgba(0,0,0,0.12);
    background: #efefef;
  }

  @media (max-width: ${bp.md}) { padding: 12px 18px; gap: 10px; border-radius: ${radius.md}; }
  @media (max-width: ${bp.xs}) { padding: 10px 14px; gap: 8px; }
`;

export const LocationContent = styled.div`
  display: flex;
  justify-content: space-between;
  width: 100%;
  font-weight: 500;
  font-size: 14px;
`;

export const CardTime = styled.h3`
  font-weight: 500;
  font-size: clamp(18px, 2vw, 24px);
  transition: color ${transition.normal};
  ${CardContainer}:hover & { color: ${colors.teal}; }
`;

export const ForecastContainer = styled.div`
  display: flex;
  justify-content: space-between;
  width: 100%;
  gap: 8px;
`;

// Общие стили для кнопкоподобных элементов
const buttonBase = `
  border-radius: ${radius.sm};
  padding: 8px 25px;
  font-weight: 500;
  font-size: 10px;
  cursor: pointer;
  background: ${colors.accent};
  transition: transform 0.25s ease, background 0.25s ease;

  &:hover  { transform: scale(1.05); background: ${colors.accentHover}; }
  &:active { transform: scale(0.96); }
`;

export const CardForecast = styled.div`
  ${buttonBase}
  @media (max-width: ${bp.md}) { padding: 6px 14px; }
`;

export const DateContainer = styled.div`
  font-weight: 500;
  font-size: 14px;
  display: flex;
  gap: 13px;
`;

export const DateDivider = styled.div`
  border: 1px solid ${colors.black};
`;

export const CardTemperature = styled.h2`
  font-weight: 500;
  font-size: clamp(22px, 3vw, 32px);
  transition: transform ${transition.normal}, color ${transition.normal};
  ${CardContainer}:hover & { transform: scale(1.06); color: ${colors.accentHover}; }
`;

export const ActionContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  margin-top: ${spacing.md};
  width: 100%;

  img {
    width: 30px;
    height: 30px;
    cursor: pointer;
    transition: transform 0.25s ease, opacity 0.25s ease;
    &:hover { transform: scale(1.15) rotate(5deg); opacity: 0.8; }
  }

  @media (max-width: ${bp.md}) { img { width: 24px; height: 24px; } }
  @media (max-width: ${bp.xs}) { img { width: 20px; height: 20px; } }
`;

export const ActionsLeft = styled.div`
  display: flex;
  gap: 16px;
`;

export const ActionsSeeMore = styled.div`
  ${buttonBase}
  white-space: nowrap;
  &:hover { transform: translateY(-2px); }
`;
