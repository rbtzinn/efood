import styled from 'styled-components'
import { useCart } from '../context/CartContext.jsx'
import { Link, useNavigate } from 'react-router-dom'

const Section = styled.section`
  padding: 28px 0 56px;
`
const Table = styled.div`
  display: grid;
  grid-template-columns: 80px 1fr 100px 120px 40px;
  gap: 12px;
  align-items:center;
  padding: 12px 16px;
  border-bottom: 1px solid var(--border);
`

export default function Cart(){
  const { items, remove, total } = useCart()
  const nav = useNavigate()

  const goNext = () => {
    if(items.length) nav('/entrega')
  }

  return (
    <Section>
      <div className="container">
        <h1>Carrinho</h1>
        <div className="card">
          {items.length === 0 && <p style={{padding:'16px'}}>Seu carrinho está vazio.</p>}
          {items.map(item => (
            <Table key={item.id}>
              <img src={item.image} alt={item.name} style={{width:72, height:72, objectFit:'cover', borderRadius:12}} />
              <div>
                <div style={{fontWeight:700}}>{item.name}</div>
                <small style={{color:'var(--muted)'}}>Qtd: {item.qty}</small>
              </div>
              <div style={{fontWeight:700}}>{item.price.toLocaleString('pt-BR', { style:'currency', currency:'BRL' })}</div>
              <div style={{fontWeight:800}}>{(item.price*item.qty).toLocaleString('pt-BR', { style:'currency', currency:'BRL' })}</div>
              <button className="btn secondary" onClick={() => remove(item.id)}>×</button>
            </Table>
          ))}
          {items.length > 0 && (
            <div style={{display:'flex', justifyContent:'space-between', padding:'16px'}}>
              <strong>Total</strong>
              <strong>{total.toLocaleString('pt-BR', { style:'currency', currency:'BRL' })}</strong>
            </div>
          )}
        </div>

        <div style={{display:'flex', gap:12, marginTop:16}}>
          <Link className="btn secondary" to="/">Continuar comprando</Link>
          <button className="btn" onClick={goNext}>Continuar com a entrega</button>
        </div>
      </div>
    </Section>
  )
}