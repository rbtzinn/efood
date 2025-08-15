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

export default function CheckoutAddress(){
  const nav = useNavigate()
  const { total } = useCart()

  const onSubmit = (e) => {
    e.preventDefault()
    nav('/pagamento')
  }

  return (
    <Section>
      <div className="container">
        <h1>Entrega</h1>
        <Grid>
          <Card className="card">
            <form onSubmit={onSubmit}>
              <label>Quem irá receber</label>
              <input defaultValue="João Paulo de Souza" required />

              <label>Cidade</label>
              <input placeholder="Recife" required />

              <label>Endereço</label>
              <input placeholder="Rua Exemplo" required />

              <label>CEP</label>
              <input placeholder="00000-000" required />

              <label>Número</label>
              <input placeholder="123" required />

              <label>Complemento (opcional)</label>
              <input placeholder="Apto 101" />

              <div style={{marginTop:16, display:'flex', gap:12}}>
                <button type="button" onClick={()=>nav('/carrinho')} className="btn secondary">Voltar para o carrinho</button>
                <button type="submit" className="btn">Continuar com o pagamento</button>
              </div>
            </form>
          </Card>
          <Card className="card">
            <div style={{display:'flex', justifyContent:'space-between'}}>
              <strong>Valor total</strong>
              <strong>{total.toLocaleString('pt-BR', { style:'currency', currency:'BRL' })}</strong>
            </div>
          </Card>
        </Grid>
      </div>
    </Section>
  )
}