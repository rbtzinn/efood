import styled from 'styled-components'
import { useEffect } from 'react'
import { useCart } from '../context/CartContext.jsx'

const Section = styled.section`
  padding: 28px 0 56px;
`
const Card = styled.div`
  padding: 20px;
`

function randomOrder(){
  const n = Math.floor(Math.random()*900000)+100000
  return String(n)
}

export default function OrderSuccess(){
  const { clear } = useCart()
  useEffect(() => { clear() }, [clear])

  const orderId = randomOrder()

  return (
    <Section>
      <div className="container">
        <Card className="card">
          <h1>Pedido realizado - {orderId}</h1>
          <p>Estamos felizes em informar que seu pedido já está em processo de preparação e, em breve, será entregue no endereço fornecido.</p>
          <p>Gostaríamos de ressaltar que nossos entregadores não estão autorizados a realizar cobranças extras.</p>
          <p>Lembre-se da importância de higienizar as mãos após o recebimento do pedido, garantindo assim sua segurança e bem-estar durante a refeição.</p>
          <p>Esperamos que desfrute de uma deliciosa e agradável experiência gastronômica. Bom apetite!</p>
        </Card>
      </div>
    </Section>
  )
}