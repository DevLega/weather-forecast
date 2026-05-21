import styled from "styled-components";
import { theme } from "../styles/theme";

const { colors, fonts, bp } = theme;

export const Container = styled.footer`
  display: flex;
  gap: 80px;
  padding: 40px 150px;
  background: ${colors.accent};

  @media (max-width: ${bp.xl}) { padding: 40px 60px; gap: 60px; }
  @media (max-width: ${bp.md}) { padding: 32px 24px; gap: 32px; }
  @media (max-width: ${bp.sm}) {
    flex-direction: column;
    padding: 28px 16px;
    gap: 24px;
  }
`;

export const Title = styled.h3`
  font-family: ${fonts.alt};
  font-weight: 500;
  font-size: 16px;
  margin: 0 0 10px;
`;

export const AddressSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

export const AddressList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;

  p {
    font-family: ${fonts.alt};
    font-weight: 500;
    font-size: 12px;
    margin: 0;
  }
`;

export const ContactUs = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

export const ContactsList = styled.div`
  display: flex;
  gap: 20px;

  a img {
    width: 28px;
    height: 28px;
    transition: transform 0.2s ease, opacity 0.2s ease;

    &:hover { transform: scale(1.15); opacity: 0.8; }
  }
`;
