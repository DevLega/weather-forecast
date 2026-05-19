import styled from "styled-components";

export const Container = styled.header`
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin: 12px 150px;

    animation: fadeDown 0.5s ease;

    @keyframes fadeDown {
        from {
            opacity: 0;
            transform: translateY(-10px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;

export const HeaderLeft = styled.div`
    display: flex;
    align-items: center;
    gap: 111px;
`;

export const Logo = styled.img`
    transition: transform 0.3s ease;

    &:hover {
        transform: scale(1.05) rotate(-2deg);
    }

    &:active {
        transform: scale(0.98);
    }
`;

export const Nav = styled.nav`
    display: flex;
    justify-content: space-between;
    gap: 42px;
`;

export const NavItem = styled.p`
    font-family: "Montserrat Alternates";
    font-weight: 500;
    font-size: 12px;

    cursor: pointer;
    position: relative;

    transition: color 0.2s ease, transform 0.2s ease;

    &:hover {
        color: #08bfb9;
        transform: translateY(-2px);
    }

    &:active {
        transform: translateY(0px) scale(0.98);
    }

    &::after {
        content: "";
        position: absolute;
        left: 0;
        bottom: -4px;
        width: 0%;
        height: 2px;
        background-color: #08bfb9;
        transition: width 0.25s ease;
    }

    &:hover::after {
        width: 100%;
    }
`;

export const Profile = styled.div`
    display: flex;
    align-items: center;
    gap: 27px;
`;

export const ProfileAvatar = styled.img`
    width: 50px;
    height: 50px;
    border-radius: 50%;

    transition: transform 0.3s ease, box-shadow 0.3s ease;

    &:hover {
        transform: scale(1.08);
        box-shadow: 0 6px 18px rgba(0,0,0,0.15);
    }
`;

export const ProfileButton = styled.button`
    background-color: #FFB36C;
    border: none;
    width: 89px;
    height: 35px;
    border-radius: 10px;

    font-family: "Montserrat Alternates";
    font-weight: 500;
    font-size: 12px;

    cursor: pointer;

    transition: all 0.25s ease;

    &:hover {
        transform: translateY(-2px);
        background-color: #ff9f45;
        box-shadow: 0 6px 15px rgba(0,0,0,0.12);
    }

    &:active {
        transform: scale(0.95);
    }
`;