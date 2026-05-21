import styled from "styled-components";
import { theme } from "../styles/theme";

const { colors, fonts, radius, spacing, bp } = theme;

export const NewsContainer = styled.div`
  margin: ${spacing.xl} 0;
`;

export const Title = styled.h3`
  font-family: ${fonts.main};
  font-weight: 500;
  font-size: 20px;
  margin: 0 0 ${spacing.md};
`;

export const NewsFeed = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;

  @media (max-width: ${bp.xl}) { grid-template-columns: repeat(2, 1fr); }
  @media (max-width: ${bp.sm}) { grid-template-columns: 1fr; }
`;

export const Card = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  cursor: pointer;
  transition: transform 0.25s ease;

  &:hover { transform: translateY(-4px); }

  img {
    width: 100%;
    height: 180px;
    object-fit: cover;
    border-radius: ${radius.sm};

    @media (max-width: ${bp.xl}) { height: 220px; }
    @media (max-width: ${bp.sm}) { height: 200px; }
  }

  p {
    font-family: ${fonts.main};
    font-weight: 500;
    font-size: 15px;
    margin: 0;
  }
`;

export const SeeMore = styled.button`
  display: block;
  margin: ${spacing.md} auto 0;
  background: ${colors.accent};
  border-radius: ${radius.sm};
  padding: 10px 30px;
  border: none;
  cursor: pointer;
  font-family: ${fonts.main};
  font-weight: 500;
  font-size: 16px;
  transition: transform 0.2s ease, background 0.2s ease;

  &:hover  { transform: translateY(-2px); background: ${colors.accentHover}; }
  &:active { transform: scale(0.96); }
`;
