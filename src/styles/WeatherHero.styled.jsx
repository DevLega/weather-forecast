import styled from "styled-components";
import { theme } from "../styles/theme";
import bg from '../assets/Hero.png';

const { colors, fonts, radius, transition, bp } = theme;

export const HeroContent = styled.section`
  background: url(${bg}) center / cover no-repeat;
  width: 100%;
  color: ${colors.white};
  font-family: ${fonts.main};
  text-align: center;
  padding: 100px 0;

  @media (max-width: ${bp.md}) { padding: 60px 0; }
  @media (max-width: ${bp.sm}) { padding: 40px 0; }
`;

export const HeroTitle = styled.h1`
  font-weight: 600;
  font-size: clamp(24px, 5vw, 40px);
  margin: 0;
`;

export const HeroInfo = styled.div`
  margin: 80px;
  display: flex;
  justify-content: center;
  gap: 52px;

  @media (max-width: ${bp.lg}) { margin: 48px 40px; gap: 32px; }
  @media (max-width: ${bp.md}) { flex-direction: column; align-items: center; margin: 32px 24px; gap: 16px; }
`;

export const HeroDescription = styled.p`
  font-weight: 500;
  font-size: clamp(16px, 2vw, 24px);
  text-align: right;
  max-width: 400px;
  margin: 0;

  @media (max-width: ${bp.md}) { text-align: center; max-width: 100%; }
`;

export const HeroDivider = styled.div`
  border: 3px solid ${colors.white};
  @media (max-width: ${bp.md}) { display: none; }
`;

export const HeroDate = styled.p`
  text-align: left;
  display: flex;
  flex-direction: column;
  font-weight: 500;
  font-size: clamp(16px, 2vw, 24px);
  margin: 0;

  @media (max-width: ${bp.md}) { text-align: center; align-items: center; }
`;

export const HeroSearch = styled.form`
  display: flex;
  justify-content: center;
  padding: 0 16px;
  transition: transform ${transition.normal};
  &:focus-within { transform: translateY(-2px); }
`;

export const HeroSearchInput = styled.input`
  background: #D9D9D9;
  border-radius: ${radius.sm} 0 0 ${radius.sm};
  border: none;
  padding: 13px 29px;
  width: min(490px, 70vw);
  font-family: ${fonts.main};
  font-size: clamp(13px, 1.5vw, 16px);
  outline: none;
  transition: background ${transition.normal}, box-shadow ${transition.normal}, transform ${transition.normal};

  &::placeholder { transition: opacity ${transition.normal}; }
  &:focus {
    background: #f1f1f1;
    box-shadow: 0 0 20px rgba(255,255,255,0.25);
    transform: scale(1.01);
  }
  &:focus::placeholder { opacity: 0.5; }
`;

export const HeroSearchButton = styled.button`
  background: ${colors.accent};
  border: 2px solid ${colors.black};
  border-left: none;
  border-radius: 0 ${radius.sm} ${radius.sm} 0;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 10px;
  transition: background ${transition.fast}, transform 0.2s ease;

  &:hover  { background: ${colors.accentHover}; }
  &:active { transform: scale(0.93); }

  img {
    width: 25px; height: 25px;
    transition: transform ${transition.normal};
  }
  &:hover img { transform: rotate(8deg); }
`;
