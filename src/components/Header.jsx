import React from 'react'
import {
    Container,
    HeaderLeft,
    Logo,
    Nav,
    NavItem,
    Profile,
    ProfileAvatar,
    ProfileButton
} from '../styles/Header.styled'

import logo from '../assets/logo.svg'
import user from '../assets/user.svg'

export default function Header({ setOpenModal }) {

    function scrollToElement(id) {
        const element = document.getElementById(id);
        element.scrollIntoView({ behavior: 'smooth' });
    }

    return (
        <Container>
            <HeaderLeft>
                <Logo src={logo} alt='Логотип' />
                <Nav>
                    <NavItem>Who we are</NavItem>
                    <NavItem onClick={() => scrollToElement("footer")}>Contacts</NavItem>
                    <NavItem>Menu</NavItem>
                </Nav>
            </HeaderLeft>

            <Profile>
                <ProfileButton onClick={() => setOpenModal(true)}>
                    Sign up
                </ProfileButton>
            
                <ProfileAvatar src={user} alt="Аватар" />
            </Profile>
        </Container>
    )
}
