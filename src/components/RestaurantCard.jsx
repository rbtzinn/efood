import { Link } from 'react-router-dom'
import styled from 'styled-components'

const Card = styled.article`
  overflow:hidden;
  display:flex;
  flex-direction:column;
`
const Cover = styled.div`
  height: 180px;
  background: #f3f3f3;
  border-bottom: 1px solid var(--border);
  img{ width:100%; height:100%; object-fit:cover; }
`
const Body = styled.div`
  padding: 16px;
  display:flex;
  gap: 16px;
  align-items:flex-start;
  justify-content:space-between;
`
const Info = styled.div`
  display:flex; flex-direction:column; gap: 6px;
  h3{ margin:0; font-size:18px; }
  small{ color: var(--muted); font-weight:600; }
`

export default function RestaurantCard({ restaurant }){
  return (
    <Card className="card">
      <Cover><img src={restaurant.cover} alt={restaurant.name} /></Cover>
      <Body>
        <Info>
          <small>{restaurant.category}</small>
          <h3>{restaurant.name} {restaurant.rating && <span>★ {restaurant.rating}</span>}</h3>
          <p style={{margin:0, color:'var(--muted)'}}>{restaurant.about}</p>
        </Info>
        <Link className="btn" to={`/restaurante/${restaurant.id}`}>Saiba mais</Link>
      </Body>
    </Card>
  )
}