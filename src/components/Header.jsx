import { Search, User, Heart, ShoppingBag, Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'

export default function Header() {
  const headerRef = useRef(null)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const menuRef = useRef(null)

  useEffect(() => {
    if (headerRef.current) {
      gsap.fromTo(headerRef.current, 
        { opacity: 0, y: -20 },
        { opacity: 1, y: 0, duration: 0.8 }
      )
    }
  }, [])

  useEffect(() => {
    if (menuRef.current) {
      if (isMenuOpen) {
        gsap.fromTo(menuRef.current,
          { opacity: 0, x: 300 },
          { opacity: 1, x: 0, duration: 0.4, ease: 'power2.out' }
        )
      } else {
        gsap.to(menuRef.current, {
          opacity: 0,
          x: 300,
          duration: 0.3,
          ease: 'power2.in'
        })
      }
    }
  }, [isMenuOpen])

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  const closeMenu = () => {
    setIsMenuOpen(false)
  }

  return (
    <header ref={headerRef} className="header-luxury">
      <div className="header-content">
        <a href="#" className="logo">LUXE SHIRT</a>
        
        <nav className="nav-menu">
          <li><a href="#collections">Collections</a></li>
          <li><a href="#products">Produits</a></li>
          <li><a href="#about">À propos</a></li>
          <li><a href="#contact">Contact</a></li>
        </nav>

        <div className="header-icons">
          <Search size={20} strokeWidth={1.5} />
          <User size={20} strokeWidth={1.5} />
          <Heart size={20} strokeWidth={1.5} />
          <ShoppingBag size={20} strokeWidth={1.5} />
        </div>

        <button 
          className="hamburger-btn"
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {isMenuOpen && (
        <div 
          ref={menuRef}
          className="mobile-menu"
          onClick={closeMenu}
        >
          <nav className="mobile-nav">
            <a href="#collections" onClick={closeMenu}>Collections</a>
            <a href="#products" onClick={closeMenu}>Produits</a>
            <a href="#about" onClick={closeMenu}>À propos</a>
            <a href="#contact" onClick={closeMenu}>Contact</a>
          </nav>
        </div>
      )}
    </header>
  )
}
