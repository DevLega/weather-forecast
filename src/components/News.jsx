import React from 'react'
import { Card, NewsContainer, NewsFeed, SeeMore, Title } from '../styles/News.styled'

import News1 from "../assets/News/News1.png"
import News2 from "../assets/News/News2.png"
import News3 from "../assets/News/News3.png"
import News4 from "../assets/News/News4.png"


export default function News() {
  return (
    <NewsContainer>
        <Title>Interacting with our pets</Title>
        <NewsFeed>
            <Card>
                <img src={News1} alt="" />
                <p>Rescue pups pose as ghosts in festive photo shoot</p>
            </Card>
            <Card>
                <img src={News2} alt="" />
                <p>Cat interrupts morning coffee on sunny Washington morning</p>
            </Card>  
            <Card>
                <img src={News3} alt="" />
                <p>New study finds dogs pay more attention to women</p>
            </Card>  
            <Card>
                <img src={News4} alt="" />
                <p>Petting dogs gives health benefit, even if they are not yours</p>
            </Card>  
        </NewsFeed>
        <SeeMore>See more</SeeMore>
    </NewsContainer>
  )
}
