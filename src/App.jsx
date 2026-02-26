import './App.css'
import { BrowserRouter, Routes, Route, Link, Outlet } from 'react-router-dom'
import Layout from './Layout'
import HomePage from './HomePage'
import PriceChecker from './PriceChecker'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout Link={Link} Outlet={Outlet} />}>
          <Route index element={<HomePage />} />
          <Route path="price-checker" element={<PriceChecker />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App

