import styled from 'styled-components'
import { useNavigate, useParams } from 'react-router-dom'
import { restaurants } from '../data/restaurants.js'
import { useCart } from '../context/CartContext.jsx'

const Section = styled.section`
  padding: 28px 0 56px;
`
const Layout = styled.div`
  display:grid;
  grid-template-columns: 1.2fr 1.8fr;
  gap: 24px;
  @media(max-width: 900px){
    grid-template-columns: 1fr;
  }
`
const Box = styled.div`
  padding: 20px;
`
const Title = styled.h1`
  margin: 0;
`
const Muted = styled.p`
  color: var(--muted);
  line-height: 1.7;
  font-weight: 600;
`
const Price = styled.div`
  font-weight: 800;
  font-size: 20px;
  margin: 8px 0 16px;
`

export default function Product(){
  const { restaurantId, productId } = useParams()
  const nav = useNavigate()
  const { add } = useCart()

  const restaurant = restaurants.find(r => r.id === restaurantId)
  const product = restaurant?.products.find(p => p.id === productId)

  if(!restaurant || !product){
    return <div className="container"><p>Produto não encontrado.</p></div>
  }

  const addToCart = () => {
    add({ id: product.id, name: product.name, price: product.price, image: product.image, restaurantId })
    nav('/carrinho')
  }

  return (
    <Section>
      <div className="container">
        <Layout>
          <div className="card">
            <img src={product.image} alt={product.name} />
          </div>
          <Box className="card">
            <Title>{product.name}</Title>
            <Muted>{product.description}</Muted>
            <div>Serve: {product.serves}</div>
            <Price>{product.price.toLocaleString('pt-BR', { style:'currency', currency:'BRL' })}</Price>
            <button className="btn" onClick={addToCart}>Adicionar ao carrinho</button>
          </Box>
        </Layout>
      </div>
    </Section>
  )
}