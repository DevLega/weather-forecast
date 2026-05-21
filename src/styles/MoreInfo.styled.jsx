import styled from "styled-components";
import { theme } from "../styles/theme";

const { colors, fonts, radius, spacing, bp } = theme;

export const InfoContainer = styled.div`
  width: 100%;
  background: ${colors.bg};
  border-radius: ${radius.lg};
  padding: 40px 77px;
  margin: ${spacing.xl} 0;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;

  @media (max-width: ${bp.lg}) { padding: 32px 40px; }
  @media (max-width: ${bp.md}) { grid-template-columns: repeat(2, 1fr); padding: 24px 20px; gap: 16px; }
  @media (max-width: ${bp.sm}) { grid-template-columns: 1fr; }
`;

export const InfoCard = styled.div`
  background: ${colors.bgDark};
  border-radius: ${radius.sm};
  padding: 20px 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  transition: transform 0.25s ease, box-shadow 0.25s ease;

  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 6px 18px rgba(0,0,0,0.08);
  }

  h3 {
    font-family: ${fonts.main};
    font-weight: 500;
    font-size: 16px;
    margin: 0;
  }
  h2 {
    font-family: ${fonts.main};
    font-weight: 500;
    font-size: clamp(22px, 2.5vw, 32px);
    margin: 4px 0 0;
  }
  img {
    margin-top: 23px;
    width: 85px; height: 85px;
    @media (max-width: ${bp.md}) { width: 60px; height: 60px; }
  }
`;
