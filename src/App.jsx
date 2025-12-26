import { useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'
import Header from './components/Header/Header'
import HomePage from './pages/HomePage/HomePage'
import CartPage from './pages/CartPage/CartPage'
import CategoryPage from './pages/CategoryPage/CategoryPage'
import DetailPage from './pages/DetailPage/DetailPage'
import { categoryStore } from './store/store'
import wheel from './assets/wheel.svg' 
import "./style.scss"

function App() {
  const getCategories = categoryStore(state => state.getCategories)

  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getCategories()
  }, [getCategories])

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 3000)
    return () => clearTimeout(timer)
  }, [])

  if (loading) {
    return <img src={wheel} alt="Loading Wheel" className="wheel-loader" />
  }

  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/category/:category" element={<CategoryPage />} />
        <Route path="/product/:id" element={<DetailPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
