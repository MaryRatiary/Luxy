import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function Collections() {
  const collectionRef = useRef(null)
  const itemsRef = useRef([])

  useEffect(() => {
    const items = itemsRef.current
    
    items.forEach((item, index) => {
      gsap.fromTo(item,
        { opacity: 0, y: 50 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 0.8,
          delay: index * 0.2,
          scrollTrigger: {
            trigger: item,
            start: 'top 50%',
            toggleActions: 'play none none none'
          }
        }
      )

      item.addEventListener('mouseenter', () => {
        gsap.to(item.querySelector('img'), {
          scale: 1.08,
          duration: 0.4
        })
      })

      item.addEventListener('mouseleave', () => {
        gsap.to(item.querySelector('img'), {
          scale: 1,
          duration: 0.4
        })
      })
    })

    return () => {
      itemsRef.current.forEach(item => {
        item.removeEventListener('mouseenter', null)
        item.removeEventListener('mouseleave', null)
      })
    }
  }, [])

  const collections = [
    {
      title: 'Collection Classique',
      description: "Les incontournables réinventés",
      image: '/photo/chemisebleu.jpg'
    },
    {
      title: 'Collection Moderne',
      description: "Innovation et style contemporain",
      image: '/photo/collection.jpg'
    },
    {
      title: 'Collection Premium',
      description: "L'excellence en édition limitée",
      image: '/photo/chemise blanc.jpg'
    }
  ]

  return (
    <section id="collections" ref={collectionRef} className="section-padding bg-white">
      <h2 className="section-title">Nos Collections</h2>
      <p className="section-subtitle">Découvrez nos collections exclusives</p>

      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(3, 1fr)', 
        gap: '40px',
        maxWidth: '1400px',
        margin: '0 auto'
      }} className="collections-grid">
        {collections.map((collection, index) => (
          <div 
            key={index}
            ref={el => itemsRef.current[index] = el}
            style={{
              overflow: 'hidden',
              cursor: 'pointer',
              position: 'relative'
            }}
          >
            <div style={{
              height: '400px',
              overflow: 'hidden',
              borderRadius: '8px',
              marginBottom: '20px'
            }}>
              <img 
                src={collection.image} 
                alt={collection.title}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  transition: 'transform 0.4s ease'
                }}
              />
            </div>
            <h3 style={{ fontSize: '24px', marginBottom: '10px', letterSpacing: '0.5px' }}>
              {collection.title}
            </h3>
            <p style={{ fontSize: '14px', color: '#999', fontWeight: '400' }}>
              {collection.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
