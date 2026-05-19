import styled from "styled-components";

export const ModalOverlay = styled.div`
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100vh;

    background: rgba(0, 0, 0, 0.4);
    backdrop-filter: blur(6px);

    display: flex;
    align-items: center;
    justify-content: center;

    animation: fadeIn 0.25s ease;

    @keyframes fadeIn {
        from {
            opacity: 0;
        }
        to {
            opacity: 1;
        }
    }
`;

export const ModalBox = styled.div`
    width: 420px;
    background: #fff;
    border-radius: 24px;

    padding: 30px 35px;

    font-family: Montserrat;

    animation: pop 0.25s ease;

    @keyframes pop {
        from {
            transform: scale(0.9);
            opacity: 0;
        }
        to {
            transform: scale(1);
            opacity: 1;
        }
    }
`;

export const Title = styled.h2`
    text-align: center;
    font-weight: 600;
    margin-bottom: 25px;
`;

export const Label = styled.p`
    font-size: 12px;
    margin: 12px 0 6px;
    font-weight: 500;
`;

export const Input = styled.input`
    width: 100%;
    padding: 12px 14px;
    border-radius: 10px;
    border: none;
    background: #e8e8e8;
    outline: none;

    transition: 0.2s;

    &:focus {
        background: #dedede;
        transform: scale(1.01);
    }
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

    transition: 0.2s;

    &:hover {
        transform: translateY(-2px);
        background: #ff9f45;
    }

    &:active {
        transform: scale(0.97);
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