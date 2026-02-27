import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function Footer() {
  const footerRef = useRef(null)

  useEffect(() => {
    gsap.fromTo(footerRef.current,
      { opacity: 0 },
      {
        opacity: 1,
        duration: 0.6,
        scrollTrigger: {
          trigger: footerRef.current,
          start: 'top 90%'
        }
      }
    )
  }, [])

  return (
    <footer ref={footerRef} style={{ backgroundColor: '#0f0f0f', color: '#ccc', paddingTop: '60px', paddingBottom: '30px' }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 40px' }}>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(4, 1fr)', 
          gap: '50px',
          marginBottom: '60px'
        }} className="footer-grid">
          <div>
            <h4 style={{ color: 'white', marginBottom: '20px', fontSize: '16px', fontWeight: '600', letterSpacing: '1px' }}>
              LUXE SHIRT
            </h4>
            <p style={{ fontSize: '13px', lineHeight: '1.8', color: '#999' }}>
              L'art de la chemiserie traditionnelle revisité par la modernité. Qualité, élégance et raffinement.
            </p>
          </div>

          <div>
            <h4 style={{ color: 'white', marginBottom: '20px', fontSize: '14px', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '1px' }}>
              Collections
            </h4>
            <ul style={{ listStyle: 'none' }}>
              {['Classique', 'Moderne', 'Premium'].map(item => (
                <li key={item} style={{ marginBottom: '12px' }}>
                  <a href="#" style={{ color: '#999', textDecoration: 'none', fontSize: '13px', transition: 'color 0.3s' }}
                    onMouseEnter={(e) => e.target.style.color = '#c9a961'}
                    onMouseLeave={(e) => e.target.style.color = '#999'}
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 style={{ color: 'white', marginBottom: '20px', fontSize: '14px', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '1px' }}>
              Support
            </h4>
            <ul style={{ listStyle: 'none' }}>
              {['FAQ', 'Livraison', 'Retours'].map(item => (
                <li key={item} style={{ marginBottom: '12px' }}>
                  <a href="#" style={{ color: '#999', textDecoration: 'none', fontSize: '13px', transition: 'color 0.3s' }}
                    onMouseEnter={(e) => e.target.style.color = '#c9a961'}
                    onMouseLeave={(e) => e.target.style.color = '#999'}
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 style={{ color: 'white', marginBottom: '20px', fontSize: '14px', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '1px' }}>
              Contact
            </h4>
            <p style={{ fontSize: '13px', marginBottom: '10px', color: '#999' }}>
              contact@luxeshirt.com
            </p>
            <p style={{ fontSize: '13px', color: '#999' }}>
              +33 1 23 45 67 89
            </p>
          </div>
        </div>

        <div style={{ borderTop: '1px solid #333', paddingTop: '30px', textAlign: 'center' }}>
          <p style={{ fontSize: '12px', color: '#666' }}>
            © 2026 LUXE SHIRT. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  )
}
