import { Truck, Shield, Star } from 'lucide-react'
import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function Features() {
  const featuresRef = useRef(null)
  const itemsRef = useRef([])

  useEffect(() => {
    itemsRef.current.forEach((item, index) => {
      gsap.fromTo(item,
        { opacity: 0, y: 40 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 0.8,
          delay: index * 0.15,
          scrollTrigger: {
            trigger: featuresRef.current,
            start: 'top 70%',
            toggleActions: 'play none none none'
          }
        }
      )
    })
  }, [])

  const features = [
    {
      icon: Truck,
      title: 'Livraison Express',
      description: 'Partout dans le monde en 2-3 jours'
    },
    {
      icon: Shield,
      title: 'Garantie Premium',
      description: 'Qualité assurée pendant 5 ans'
    },
    {
      icon: Star,
      title: 'Artisanat',
      description: 'Confectionnées par nos maîtres tisserands'
    }
  ]

  return (
    <section ref={featuresRef} className="section-padding" style={{ backgroundColor: '#f9f9f9' }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(3, 1fr)', 
          gap: '60px'
        }} className="features-grid">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div 
                key={index}
                ref={el => itemsRef.current[index] = el}
                style={{ textAlign: 'center' }}
              >
                <div style={{
                  width: '80px',
                  height: '80px',
                  margin: '0 auto 30px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: '#f0f0f0',
                  borderRadius: '50%',
                  cursor: 'pointer'
                }}
                onMouseEnter={(e) => {
                  gsap.to(e.currentTarget, {
                    backgroundColor: '#c9a961',
                    duration: 0.3
                  })
                  gsap.to(e.currentTarget.querySelector('svg'), {
                    color: 'white',
                    duration: 0.3
                  })
                }}
                onMouseLeave={(e) => {
                  gsap.to(e.currentTarget, {
                    backgroundColor: '#f0f0f0',
                    duration: 0.3
                  })
                  gsap.to(e.currentTarget.querySelector('svg'), {
                    color: '#1a1a1a',
                    duration: 0.3
                  })
                }}>
                  <Icon size={40} strokeWidth={1} />
                </div>
                <h3 style={{ fontSize: '20px', marginBottom: '15px', letterSpacing: '0.5px' }}>
                  {feature.title}
                </h3>
                <p style={{ fontSize: '14px', color: '#666', lineHeight: '1.6' }}>
                  {feature.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
