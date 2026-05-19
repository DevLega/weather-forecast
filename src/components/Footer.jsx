import React from 'react'

import {
  AddressList,
  AddressSection,
  Title,
  Container,
  ContactUs,
  ContactsList
} from '../styles/Footer.styled'

import logo from '../assets/logo.svg'

import Instagram from '../assets/Sociality/Instagram.svg'
import Facebook from '../assets/Sociality/Facebook.svg'
import WhatsApp from '../assets/Sociality/WhatsApp.svg'


export default function Footer() {
  return (
    <Container id="footer">
      <img src={logo} alt="" />
      <AddressSection>
        <Title>Address</Title>
        <AddressList>
          <p>Svobody str. 35</p>
          <p>Kyiv</p>
          <p>Ukraine</p>
        </AddressList>
      </AddressSection>

      <ContactUs>
        <Title>Contact us</Title>
        <ContactsList>
          <a href=""><img src={Instagram} alt="" /></a>
          <a href=""><img src={Facebook} alt="" /></a>
          <a href=""><img src={WhatsApp} alt="" /></a>
        </ContactsList>
      </ContactUs>
    </Container>
  )
}
