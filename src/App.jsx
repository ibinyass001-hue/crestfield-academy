import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import {
  ArrowRight,
  BookOpen,
  GraduationCap,
  School,
  ShieldCheck,
  MapPin,
  Mail,
  Phone,
  Menu,
  X
} from 'lucide-react'
import StudentPortal from './components/StudentPortal'
import './App.css'

const programmes = [
  {
    title: 'Early Years',
    subtitle: 'Creche & Nursery',
    description: 'A nurturing foundation for curious young minds.',
    icon: School
  },
  {
    title: 'Primary School',
    subtitle: 'Primary 1 – 6',
    description: 'Building confidence, creativity and strong academic foundations.',
    icon: BookOpen
  },
  {
    title: 'Secondary School',
    subtitle: 'JSS & SSS',
    description: 'Preparing future leaders for examinations and higher education.',
    icon: GraduationCap
  }
]

const navigation = [
  { label: 'Home', href: '#home' },
  { label: 'Academics', href: '#academics' },
  { label: 'Our School', href: '#about' },
  { label: 'Admissions', href: '#admissions' },
  { label: 'Student Portal', href: '#student-portal' }
]

function Crest() {
  return (
    <svg viewBox="0 0 64 72" className="crest" aria-hidden="true">
      <path
        d="M4 5 H60 V36 C60 52 46 64 32 69 C18 64 4 52 4 36 Z"
        fill="#102544"
        stroke="#c5a365"
        strokeWidth="3"
      />
      <path
        d="M14 24 L32 15 L50 24 L32 33 Z"
        fill="#c5a365"
      />
      <path
        d="M21 33 V41 Q32 49 43 41 V33 L32 39 Z"
        fill="#c5a365"
      />
      <path
        d="M32 47 V56 M20 47 Q26 45 32 49 Q38 45 44 47 V55 Q38 53 32 57 Q26 53 20 55 Z"
        fill="none"
        stroke="#c5a365"
        strokeWidth="2"
      />
    </svg>
  )
}

function Brand() {
  return (
    <a className="brand" href="#home">
      <Crest />
      <span>
        <strong>Crestfield</strong>
        <small>ACADEMY</small>
      </span>
    </a>
  )
}

function App() {
  const heroRef = useRef(null)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const context = gsap.context(() => {
      gsap.from('.hero-content > *', {
        y: 24,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: 'power2.out'
      })
    }, heroRef)

    return () => context.revert()
  }, [])

  function closeMenu() {
    setMenuOpen(false)
  }

  return (
    <>
      <header className="header" id="home">
        <div className="container nav">
          <Brand />

          <nav
            className={`nav-links ${menuOpen ? 'is-open' : ''}`}
            id="main-navigation"
            aria-label="Main navigation"
          >
            {navigation.map((item) => (
              <a
                href={item.href}
                key={item.href}
                onClick={closeMenu}
              >
                {item.label}
              </a>
            ))}

            <a
              className="mobile-enquire"
              href="#admissions"
              onClick={closeMenu}
            >
              Enquire Now <ArrowRight size={17} />
            </a>
          </nav>

          <a className="button button-gold desktop-enquire" href="#admissions">
            Enquire Now <ArrowRight size={17} />
          </a>

          <button
            type="button"
            className="menu-toggle"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="main-navigation"
          >
            {menuOpen ? <X size={25} /> : <Menu size={25} />}
          </button>
        </div>
      </header>

      <main>
        <section className="hero" ref={heroRef}>
          <div className="container hero-content">
            <span className="eyebrow">CRESTFIELD ACADEMY</span>
            <h1>Building tomorrow's leaders.</h1>
            <p>
              Inspiring academic excellence, strong character and
              purposeful leadership in every child.
            </p>
            <div className="hero-actions">
              <a className="button button-gold" href="#admissions">
                Admissions <ArrowRight size={18} />
              </a>
              <a className="button button-outline" href="#about">
                Discover Our School
              </a>
            </div>
          </div>
        </section>

        <section className="values">
          <div className="container value-grid">
            <div><BookOpen /> Academic Excellence</div>
            <div><ShieldCheck /> Character & Discipline</div>
            <div><GraduationCap /> Future Leadership</div>
          </div>
        </section>

        <section className="section" id="academics">
          <div className="container">
            <span className="eyebrow dark">OUR ACADEMICS</span>
            <h2>Learning at every stage.</h2>
            <p className="section-intro">
              A structured learning journey from early childhood
              through secondary education.
            </p>
            <div className="programme-grid">
              {programmes.map(({ title, subtitle, description, icon: Icon }) => (
                <article className="programme-card" key={title}>
                  <div className="programme-icon">
                    <Icon size={27} />
                  </div>
                  <span className="programme-subtitle">{subtitle}</span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section about" id="about">
          <div className="container">
            <span className="eyebrow dark">OUR SCHOOL</span>
            <h2>Education with purpose.</h2>
            <p className="section-intro">
              At Crestfield Academy, we believe education goes beyond
              the classroom. We nurture responsible, confident learners
              through academic development, discipline and a supportive
              school community.
            </p>
          </div>
        </section>

        <section className="section admissions" id="admissions">
          <div className="container">
            <span className="eyebrow">ADMISSIONS</span>
            <h2>Start your child's journey.</h2>
            <p>Enquire about our academic programmes and admissions process.</p>
            <a className="button button-gold" href="#contact">
              Contact the School <ArrowRight size={18} />
            </a>
          </div>
        </section>

        <StudentPortal />
      </main>

      <footer className="footer" id="contact">
        <div className="container footer-content">
          <Brand />
          <p>Excellence in learning. Integrity in character.</p>
          <a href="#home">Back to top <ArrowRight size={16} /></a>
        </div>
      </footer>
    </>
  )
}

export default App
