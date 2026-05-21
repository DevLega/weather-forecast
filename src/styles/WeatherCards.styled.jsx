import styled from "styled-components";
import { theme } from "../styles/theme";

const { spacing, bp } = theme;

export const CardsContainer = styled.div`
  margin: ${spacing.xl} auto;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;

  @media (max-width: ${bp.xl}) { grid-template-columns: repeat(2, 1fr); }
  @media (max-width: ${bp.md}) { grid-template-columns: 1fr; gap: 14px; }
`;
