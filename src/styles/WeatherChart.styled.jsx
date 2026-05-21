import styled from "styled-components";
import { theme } from "../styles/theme";

const { colors, fonts, radius, spacing, bp } = theme;

export const ChartContainer = styled.div`
  width: 100%;
  background: ${colors.bg};
  border-radius: ${radius.lg};
  padding: ${spacing.md};
  margin: ${spacing.xl} 0;
  display: flex;
  flex-direction: column;

  @media (max-width: ${bp.md}) { padding: 14px; }
`;

export const ChartTitle = styled.h3`
  font-family: ${fonts.main};
  font-weight: 600;
  font-size: 16px;
  margin: 0 0 ${spacing.md} 77px;

  @media (max-width: ${bp.md}) { margin-left: 16px; }
`;
