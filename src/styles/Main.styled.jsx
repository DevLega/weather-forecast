import styled from "styled-components";
import { theme } from "../styles/theme";

const { bp } = theme;

export const Container = styled.div`
  width: 100%;
  max-width: 1140px;
  margin: 0 auto;
  padding: 0 16px;

  @media (max-width: ${bp.xl}) { max-width: 960px; }
  @media (max-width: ${bp.lg}) { max-width: 720px; }
  @media (max-width: ${bp.md}) { max-width: 540px; padding: 0 12px; }
  @media (max-width: ${bp.sm}) { max-width: 100%;  padding: 0 10px; }
`;
