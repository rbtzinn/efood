import { createGlobalStyle } from 'styled-components'

const GlobalStyles = createGlobalStyle`
  :root{
    --primary: #E66767;
    --dark: #4B4B4B;
    --light: #fff;
    --bg: #FAFAFA;
    --card: #FFFFFF;
    --muted: #7A7A7A;
    --border: #E5E5E5;
    --radius: 16px;
    --shadow: 0 10px 25px rgba(0,0,0,0.08);
  }

  *{ box-sizing: border-box; }
  html, body, #root{ height:100%; }
  body{
    margin:0;
    font-family: 'Montserrat', system-ui, -apple-system, Segoe UI, Roboto, sans-serif;
    color: var(--dark);
    background: var(--bg);
  }

  a{ color:inherit; text-decoration:none; }
  ul{ list-style:none; padding:0; margin:0; }
  img{ max-width:100%; display:block; }

  .container{
    max-width: 1140px;
    margin: 0 auto;
    padding: 0 24px;
  }

  .btn{
    display:inline-flex;
    align-items:center;
    justify-content:center;
    gap:8px;
    padding: 12px 20px;
    border-radius: 999px;
    border: 1px solid transparent;
    background: var(--primary);
    color: var(--light);
    font-weight: 700;
    cursor:pointer;
    transition: transform .06s ease, box-shadow .2s ease;
    box-shadow: var(--shadow);
  }
  .btn:active{ transform: translateY(1px) scale(.99); }
  .btn.secondary{
    background: var(--light);
    color: var(--primary);
    border-color: var(--primary);
    box-shadow: none;
  }

  .card{
    background: var(--card);
    border: 1px solid var(--border);
    border-radius: var(--radius);
    box-shadow: var(--shadow);
  }

  input, select{
    width: 100%;
    padding: 12px 14px;
    border-radius: 12px;
    border: 1px solid var(--border);
    font-size: 14px;
    outline: none;
  }

  label{
    font-weight: 600;
    font-size: 12px;
    color: var(--muted);
    display:block;
    margin: 12px 0 6px;
  }
`

export default GlobalStyles