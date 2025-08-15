import { Link, useLocation } from 'react-router-dom'
import styled from 'styled-components'
import { useCart } from '../context/CartContext.jsx'

const Wrapper = styled.header`
  background: var(--light);
  border-bottom: 1px solid var(--border);
  position: sticky;
  top: 0;
  z-index: 10;
`

const Bar = styled.div`
  display:flex;
  align-items:center;
  justify-content:space-between;
  padding: 18px 0;
`

const Brand = styled(Link)`
  font-weight: 800;
  font-size: 24px;
  color: var(--primary);
  letter-spacing: .5px;
`

const Nav = styled.nav`
  display:flex;
  gap: 18px;
  a{
    font-weight:700;
    font-size:14px;
    color: var(--dark);
    opacity: .9;
  }
  .active{ color: var(--primary); }
`

export default function Header(){
  const { items } = useCart()
  const location = useLocation()
  const count = items.reduce((s,i)=> s + i.qty, 0)
  return (
    <Wrapper>
      <div className="container">
        <Bar>
          <Brand to="/">efood</Brand>
          <Nav>
            <Link className={location.pathname === '/' ? 'active':''} to="/">Restaurantes</Link>
            <Link className={location.pathname.includes('/carrinho') ? 'active':''} to="/carrinho">{count} produto(s) no carrinho</Link>
          </Nav>
        </Bar>
      </div>
    </Wrapper>
  )
}