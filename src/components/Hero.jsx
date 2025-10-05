import { Link } from 'react-router-dom'

export default function Hero(){
  return (
    <section className="hero">
      <div className="container hero-grid">
        <div>
          <span className="chip">Creative • Performance • Growth</span>
          <h1>Grow faster with a bold brand & smart campaigns.</h1>
          <p>
            We help businesses stand out with strategy, design and performance marketing.
            From logo to launch — everything under one creative roof.
          </p>
          <div className="hero-cta">
            <Link to="/contact" className="btn">Get a Free Proposal</Link>
            <a className="btn btn-outline" href="tel:+918287321154">Call: +91 82873 21154</a>
          </div>
        </div>
        <div className="hero-card">
          <strong>What we do</strong>
          <ul className="muted">
            <li>Branding & Visual Identity</li>
            <li>Social Media & Performance Ads</li>
            <li>Website & Landing Pages</li>
            <li>Content & Creative Production</li>
          </ul>
        </div>
      </div>
    </section>
  )
}
