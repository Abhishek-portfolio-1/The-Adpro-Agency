import { NavLink, Link } from 'react-router-dom'

export default function Navbar(){
  return (
    <header className="site-header">
      <div className="container nav">
        <Link to="/" className="brand" aria-label="The Adpro Agency home">
          <img src="/logo.png" alt="The Adpro Agency logo" />
          <span>THE ADPRO AGENCY</span>
        </Link>
        <nav className="links" aria-label="Primary">
          <NavLink to="/" end className={({isActive}) => isActive ? 'active' : undefined}>Home</NavLink>
          <NavLink to="/services" className={({isActive}) => isActive ? 'active' : undefined}>Services</NavLink>
          <NavLink to="/portfolio" className={({isActive}) => isActive ? 'active' : undefined}>Portfolio</NavLink>
          <NavLink to="/contact" className={({isActive}) => isActive ? 'active' : undefined}>Contact</NavLink>
        </nav>
        <a className="btn" href="https://wa.me/918287321154" target="_blank" rel="noreferrer">WhatsApp</a>
      </div>
    </header>
  )
}
