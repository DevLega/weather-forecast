import styled, { keyframes } from "styled-components";

const fadeIn = keyframes`
  from { opacity: 0; }
  to   { opacity: 1; }
`;

const pop = keyframes`
  from { transform: scale(0.9); opacity: 0; }
  to   { transform: scale(1);   opacity: 1; }
`;

export const ModalOverlay = styled.div`
  position: fixed;
  inset: 0; 

  background: rgba(0, 0, 0, 0.4);
  backdrop-filter: blur(6px);

  display: flex;
  align-items: center;
  justify-content: center;

  animation: ${fadeIn} 0.25s ease;
`;

export const ModalBox = styled.div`
  width: 420px;
  background: #fff;
  border-radius: 24px;
  padding: 30px 35px;
  font-family: Montserrat;

  animation: ${pop} 0.25s ease;
`;

export const Title = styled.h2`
  text-align: center;
  font-weight: 600;
  margin-bottom: 25px;
`;

export const Label = styled.p`
  font-size: 12px;
  font-weight: 500;
  margin: 12px 0 6px;
`;

export const Input = styled.input`
  width: 100%;
  padding: 12px 14px;
  border-radius: 10px;
  border: 1px solid ${({ $error }) => ($error ? "#e74c3c" : "transparent")};
  background: #e8e8e8;
  outline: none;
  transition: background 0.2s, transform 0.2s, border-color 0.2s;

  &:focus {
    background: #dedede;
    transform: scale(1.01);
    border-color: ${({ $error }) => ($error ? "#e74c3c" : "transparent")};
  }
`;

export const ErrorText = styled.span`
  display: block;
  color: #e74c3c;
  font-size: 11px;
  margin-top: 4px;
`;

export const Button = styled.button`
  width: 100%;
  margin-top: 20px;
  padding: 12px;
  border: none;
  border-radius: 12px;
  background: #FFB36C;
  cursor: pointer;
  font-weight: 500;
  transition: transform 0.2s, background 0.2s;

  &:hover:not(:disabled) {
    transform: translateY(-2px);
    background: #ff9f45;
  }

  &:active:not(:disabled) {
    transform: scale(0.97);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

export const FooterText = styled.p`
  text-align: center;
  font-size: 11px;
  margin-top: 12px;

  span {
    cursor: pointer;
    text-decoration: underline;
  }
`;