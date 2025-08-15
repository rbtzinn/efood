import { Routes, Route } from 'react-router-dom'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import Restaurant from './pages/Restaurant.jsx'
import Product from './pages/Product.jsx'
import Cart from './pages/Cart.jsx'
import CheckoutAddress from './pages/CheckoutAddress.jsx'
import CheckoutPayment from './pages/CheckoutPayment.jsx'
import OrderSuccess from './pages/OrderSuccess.jsx'

export default function App(){
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/restaurante/:id" element={<Restaurant />} />
        <Route path="/produto/:restaurantId/:productId" element={<Product />} />
        <Route path="/carrinho" element={<Cart />} />
        <Route path="/entrega" element={<CheckoutAddress />} />
        <Route path="/pagamento" element={<CheckoutPayment />} />
        <Route path="/sucesso" element={<OrderSuccess />} />
      </Routes>
      <Footer />
    </>
  )
}