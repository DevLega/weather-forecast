import styled, { keyframes } from "styled-components";
import { theme } from "../styles/theme";

const { colors, fonts, radius, transition, bp } = theme;

const fadeDown = keyframes`
  from { opacity: 0; transform: translateY(-10px); }
  to   { opacity: 1; transform: translateY(0);     }
`;

export const Container = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: 12px 150px;
  animation: ${fadeDown} 0.5s ease;

  @media (max-width: ${bp.xl}) { margin: 12px 60px; }
  @media (max-width: ${bp.md}) { margin: 12px 24px; }
  @media (max-width: ${bp.sm}) { margin: 10px 16px; }
`;

export const HeaderLeft = styled.div`
  display: flex;
  align-items: center;
  gap: 80px;

  @media (max-width: ${bp.lg}) { gap: 40px; }
  @media (max-width: ${bp.md}) { gap: 20px; }
`;

export const Logo = styled.img`
  transition: transform ${transition.normal};
  @media (max-width: ${bp.sm}) { width: 80px; }

  &:hover  { transform: scale(1.05) rotate(-2deg); }
  &:active { transform: scale(0.98); }
`;

export const Nav = styled.nav`
  display: flex;
  gap: 42px;

  @media (max-width: ${bp.md}) { gap: 16px; }
  @media (max-width: ${bp.sm}) { display: none; } /* скрыть на мобиле — добавь бургер при необходимости */
`;

export const NavItem = styled.p`
  font-family: ${fonts.alt};
  font-weight: 500;
  font-size: 12px;
  cursor: pointer;
  position: relative;
  margin: 0;
  transition: color ${transition.fast}, transform ${transition.fast};

  &:hover  { color: ${colors.teal}; transform: translateY(-2px); }
  &:active { transform: translateY(0) scale(0.98); }

  &::after {
    content: "";
    position: absolute;
    left: 0; bottom: -4px;
    width: 0; height: 2px;
    background: ${colors.teal};
    transition: width 0.25s ease;
  }
  &:hover::after { width: 100%; }
`;

export const Profile = styled.div`
  display: flex;
  align-items: center;
  gap: 27px;

  @media (max-width: ${bp.sm}) { gap: 12px; }
`;

export const ProfileAvatar = styled.img`
  width: 50px;
  height: 50px;
  border-radius: 50%;
  transition: transform ${transition.normal}, box-shadow ${transition.normal};

  @media (max-width: ${bp.sm}) { width: 36px; height: 36px; }

  &:hover {
    transform: scale(1.08);
    box-shadow: 0 6px 18px rgba(0,0,0,0.15);
  }
`;

export const ProfileButton = styled.button`
  background: ${colors.accent};
  border: none;
  width: 89px;
  height: 35px;
  border-radius: ${radius.sm};
  font-family: ${fonts.alt};
  font-weight: 500;
  font-size: 12px;
  cursor: pointer;
  transition: transform ${transition.fast}, background ${transition.fast}, box-shadow ${transition.fast};

  @media (max-width: ${bp.sm}) { width: 72px; height: 30px; font-size: 11px; }

  &:hover  { transform: translateY(-2px); background: ${colors.accentHover}; box-shadow: 0 6px 15px rgba(0,0,0,0.12); }
  &:active { transform: scale(0.95); }
`;
