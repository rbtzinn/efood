import styled from 'styled-components'
import { useParams } from 'react-router-dom'
import { restaurants } from '../data/restaurants.js'
import ProductCard from '../components/ProductCard.jsx'

const Banner = styled.section`
  padding: 28px 0;
  background: var(--light);
  border-bottom: 1px solid var(--border);
  h1{ margin: 4px 0 0; }
  small{ color: var(--muted); font-weight:600; }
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

export default function Restaurant(){
  const { id } = useParams()
  const restaurant = restaurants.find(r => r.id === id)
  if(!restaurant) return <div className="container"><p>Restaurante não encontrado.</p></div>

  return (
    <div>
      <Banner>
        <div className="container">
          <small>{restaurant.category}</small>
          <h1>{restaurant.name}</h1>
        </div>
      </Banner>

      <div className="container">
        <Grid>
          {restaurant.products.map(p => (
            <ProductCard key={p.id} restaurantId={restaurant.id} product={p} />
          ))}
        </Grid>
      </div>
    </div>
  )
}