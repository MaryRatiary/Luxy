import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function Newsletter() {
  const sectionRef = useRef(null)
  const titleRef = useRef(null)
  const formRef = useRef(null)

  useEffect(() => {
    gsap.fromTo(titleRef.current,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
          toggleActions: 'play none none none'
        }
      }
    )

    gsap.fromTo(formRef.current,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        delay: 0.2,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
          toggleActions: 'play none none none'
        }
      }
    )
  }, [])

  return (
    <section ref={sectionRef} className="section-padding" style={{ backgroundColor: '#1a1a1a', color: 'white' }}>
      <div style={{ maxWidth: '600px', margin: '0 auto', textAlign: 'center' }}>
        <h2 
          ref={titleRef}
          style={{ 
            fontSize: '42px', 
            marginBottom: '20px',
            letterSpacing: '1px'
          }}
        >
          Restez Connecté
        </h2>
        <p style={{ fontSize: '16px', marginBottom: '40px', color: '#ccc', fontWeight: '300' }}>
          Inscrivez-vous à notre newsletter pour recevoir nos dernières collections en avant-première
        </p>

        <form 
          ref={formRef}
          style={{ display: 'flex', gap: '10px' }}
          onSubmit={(e) => {
            e.preventDefault()
            gsap.to(formRef.current, {
              scale: 0.98,
              duration: 0.2,
              yoyo: true,
              repeat: 1
            })
          }}
        >
          <input 
            type="email" 
            placeholder="Votre adresse email"
            style={{
              flex: 1,
              padding: '14px 20px',
              border: 'none',
              borderRadius: '4px',
              fontFamily: 'Montserrat, sans-serif',
              fontSize: '14px'
            }}
            required
          />
          <button 
            className="btn-accent"
            type="submit"
          >
            S'inscrire
          </button>
        </form>
      </div>
    </section>
  )
}
