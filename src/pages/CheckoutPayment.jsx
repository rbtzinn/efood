import styled from 'styled-components'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'

const Section = styled.section`
  padding: 28px 0 56px;
`
const Grid = styled.div`
  display:grid;
  grid-template-columns: 2fr 1fr;
  gap: 24px;
  @media(max-width: 900px){
    grid-template-columns: 1fr;
  }
`
const Card = styled.div`
  padding: 20px;
`

export default function CheckoutPayment(){
  const nav = useNavigate()
  const { total } = useCart()

  const onSubmit = (e) => {
    e.preventDefault()
    nav('/sucesso')
  }

  return (
    <Section>
      <div className="container">
        <h1>Pagamento</h1>
        <Grid>
          <Card className="card">
            <form onSubmit={onSubmit}>
              <label>Nome no cartão</label>
              <input defaultValue="João Paulo de Souza" required />

              <label>Número do cartão</label>
              <input placeholder="0000 0000 0000 0000" required />

              <div style={{display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:12}}>
                <div>
                  <label>Mês de vencimento</label>
                  <input placeholder="MM" required />
                </div>
                <div>
                  <label>Ano de vencimento</label>
                  <input placeholder="AA" required />
                </div>
                <div>
                  <label>CVV</label>
                  <input placeholder="***" required />
                </div>
              </div>

              <div style={{marginTop:16, display:'flex', gap:12}}>
                <button type="button" onClick={()=>nav('/entrega')} className="btn secondary">Voltar</button>
                <button type="submit" className="btn">Finalizar pagamento</button>
              </div>
            </form>
          </Card>
          <Card className="card">
            <div style={{display:'flex', justifyContent:'space-between'}}>
              <strong>Valor a pagar</strong>
              <strong>{total.toLocaleString('pt-BR', { style:'currency', currency:'BRL' })}</strong>
            </div>
          </Card>
        </Grid>
      </div>
    </Section>
  )
}