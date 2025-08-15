import styled from 'styled-components'
import { restaurants } from '../data/restaurants.js'
import RestaurantCard from '../components/RestaurantCard.jsx'

const Hero = styled.section`
  padding: 48px 0 24px;
  text-align: center;
  h1{
    margin: 0 0 8px;
    font-size: 28px;
  }
  p{
    margin: 0 auto;
    max-width: 680px;
    color: var(--muted);
    line-height:1.7;
    font-weight: 600;
  }
`

const Grid = styled.div`
  display:grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  margin: 24px 0 56px;
  @media(max-width: 1024px){
    grid-template-columns: repeat(2, 1fr);
  }
  @media(max-width: 640px){
    grid-template-columns: 1fr;
  }
`

const SectionTitle = styled.h2`
  margin: 32px 0 12px;
  font-size: 20px;
`

export default function Home(){
  const destaque = restaurants.find(r => r.id === 'hioki-sushi')
  const outros = restaurants
  return (
    <div>
      <Hero>
        <div className="container">
          <h1>Viva experiências gastronômicas<br/>no conforto da sua casa</h1>
          <p>Descubra restaurantes e pratos incríveis perto de você.</p>
        </div>
      </Hero>

      <div className="container">
        <SectionTitle>Japonesa — Destaque da semana</SectionTitle>
        <Grid>
          {destaque && <RestaurantCard key={destaque.id} restaurant={destaque} />}
        </Grid>

        <SectionTitle>Restaurantes</SectionTitle>
        <Grid>
          {outros.map(r => <RestaurantCard key={r.id} restaurant={r} />)}
        </Grid>
      </div>
    </div>
  )
}