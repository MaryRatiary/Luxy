import { ChevronRight } from 'lucide-react'
import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export default function Hero() {
  const titleRef = useRef(null)
  const subtitleRef = useRef(null)
  const ctaRef = useRef(null)
  const sectionRef = useRef(null)

  useEffect(() => {
    const timeline = gsap.timeline()
    
    timeline.fromTo(titleRef.current, 
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 1 }
    )
    .fromTo(subtitleRef.current, 
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8 },
      '-=0.5'
    )
    .fromTo(ctaRef.current, 
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.8 },
      '-=0.5'
    )
  }, [])

  return (
    <section ref={sectionRef} className="hero-section">
      <div className="hero-container">
        <div className="hero-grid">
          <div className="hero-content">
            <h1 
              ref={titleRef}
              style={{ 
                fontSize: '72px', 
                lineHeight: '1.1', 
                marginBottom: '30px',
                letterSpacing: '1px'
              }}
            >
              L'Élégance en Chaque Couture
            </h1>
            <p 
              ref={subtitleRef}
              style={{ 
                fontSize: '18px', 
                color: '#666', 
                marginBottom: '40px',
                fontWeight: '300',
                lineHeight: '1.8'
              }}
            >
              Découvrez nos chemises faites à la main avec les plus beaux tissus du monde. Chaque détail compte pour votre style intemporel.
            </p>
            <div ref={ctaRef} style={{ display: 'flex', gap: '20px' }} className="hero-buttons">
              <button className="btn-luxury">Découvrir</button>
              <button className="btn-outline" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                En Savoir Plus
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          <div className="hero-image-wrapper">
            <img 
              src="/photo/esthetic.jpg" 
              alt="Chemise homme luxe" 
              className="hero-image"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
