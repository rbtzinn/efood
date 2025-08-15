import styled from 'styled-components'

const Wrap = styled.footer`
  margin-top: 64px;
  padding: 32px 0 48px;
  border-top: 1px solid var(--border);
  background: var(--light);
`

const Disclaimer = styled.p`
  font-size: 12px;
  color: var(--muted);
  line-height: 1.7;
  text-align:center;
  max-width: 820px;
  margin: 12px auto 0;
`

export default function Footer(){
  return (
    <Wrap>
      <div className="container">
        <Disclaimer>
          A efood é uma plataforma para divulgação de estabelecimentos, a responsabilidade pela entrega,
          qualidade dos produtos é toda do estabelecimento contratado.
        </Disclaimer>
      </div>
    </Wrap>
  )
}