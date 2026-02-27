import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './index.css'
import './App.css'
import { ShoppingBag, Truck, Shield, Star, ChevronRight, Search, User, Heart } from 'lucide-react'
import Header from './components/Header'
import Hero from './components/Hero'
import Collections from './components/Collections'
import Features from './components/Features'
import Products from './components/Products'
import Newsletter from './components/Newsletter'
import Footer from './components/Footer'

gsap.registerPlugin(ScrollTrigger)

function App() {
  return (
    <div className="bg-white text-gray-900">
      <Header />
      <Hero />
      <Collections />
      <Features />
      <Products />
      <Newsletter />
      <Footer />
    </div>
  )
}

export default App
