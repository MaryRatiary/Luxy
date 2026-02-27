import { ShoppingBag } from 'lucide-react'
import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function Products() {
  const productsRef = useRef(null)
  const cardsRef = useRef([])

  useEffect(() => {
    cardsRef.current.forEach((card, index) => {
      gsap.fromTo(card,
        { opacity: 0, y: 60 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 0.8,
          delay: index * 0.15,
          scrollTrigger: {
            trigger: productsRef.current,
            start: 'top 70%',
            toggleActions: 'play none none none'
          }
        }
      )

      card.addEventListener('mouseenter', () => {
        gsap.to(card, {
          y: -10,
          boxShadow: '0 20px 40px rgba(0,0,0,0.15)',
          duration: 0.3
        })
        gsap.to(card.querySelector('img'), {
          scale: 1.08,
          duration: 0.4
        })
      })

      card.addEventListener('mouseleave', () => {
        gsap.to(card, {
          y: 0,
          boxShadow: '0 5px 15px rgba(0,0,0,0.08)',
          duration: 0.3
        })
        gsap.to(card.querySelector('img'), {
          scale: 1,
          duration: 0.4
        })
      })
    })

    return () => {
      cardsRef.current.forEach(card => {
        card.removeEventListener('mouseenter', null)
        card.removeEventListener('mouseleave', null)
      })
    }
  }, [])

  const products = [
    {
      name: 'Chemise Oxford Blanche',
      price: '129€',
      image: '/photo/chemise blanc.jpg',
      colors: 3
    },
    {
      name: 'Chemise Lin Beige',
      price: '149€',
      image: '/photo/chemise beige.jpg',
      colors: 4
    },
    {
      name: 'Chemise Twill Marine',
      price: '139€',
      image: '/photo/chemisebleu2.jpg',
      colors: 2
    },
    {
      name: 'Chemise Rayée Tournoi Salvia',
      price: '159€',
      image: '/photo/38222.jpg',
      colors: 5
    }
  ]

  return (
    <section id="products" ref={productsRef} className="section-padding bg-white">
      <h2 className="section-title">Nos Chemises Phares</h2>
      <p className="section-subtitle">Sélection de nos modèles les plus populaires</p>

      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(4, 1fr)', 
        gap: '30px',
        maxWidth: '1400px',
        margin: '0 auto'
      }} className="products-grid">
        {products.map((product, index) => (
          <div 
            key={index}
            ref={el => cardsRef.current[index] = el}
            className="product-card"
            style={{
              backgroundColor: 'white',
              borderRadius: '8px',
              overflow: 'hidden',
              boxShadow: '0 5px 15px rgba(0,0,0,0.08)',
              transition: 'all 0.3s ease'
            }}
          >
            <div className="product-image">
              <img 
                src={product.image} 
                alt={product.name}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover'
                }}
              />
            </div>
            <div style={{ padding: '25px' }}>
              <h3 style={{ fontSize: '18px', marginBottom: '10px', letterSpacing: '0.5px' }}>
                {product.name}
              </h3>
              <p style={{ 
                fontSize: '14px', 
                color: '#c9a961', 
                marginBottom: '15px',
                fontWeight: '600'
              }}>
                {product.price}
              </p>
              <div style={{ display: 'flex', gap: '8px', marginBottom: '15px' }}>
                {Array.from({ length: product.colors }).map((_, i) => (
                  <div 
                    key={i}
                    style={{
                      width: '20px',
                      height: '20px',
                      borderRadius: '50%',
                      backgroundColor: ['#1a1a1a', '#e8d4b8', '#1e3a8a', '#7c2d12', '#0f766e'][i],
                      border: '2px solid #f0f0f0'
                    }}
                  />
                ))}
              </div>
              <button className="btn-luxury" style={{ width: '100%', fontSize: '12px' }}>
                Ajouter au Panier
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
