export default function Footer(){
  return (
    <footer>
      <div className="container footer-inner">
        <div>
          <div className="footer-brand">
            <img src="/logo.png" alt="The Adpro Agency" />
            <strong>The Adpro Agency</strong>
          </div>
          <p className="muted" style={{marginTop: 10}}>
            Creative marketing & branding solutions. Strategy, design, and performance.
          </p>
        </div>
        <div>
          <h4>Contact</h4>
          <p className="muted">
            <a href="tel:+918287321154">+91 82873 21154</a><br/>
            <a href="mailto:theadproagency@gmail.com">theadproagency@gmail.com</a><br/>
            <a href="https://wa.me/918287321154" target="_blank" rel="noreferrer">WhatsApp</a>
          </p>
        </div>
        <div>
          <h4>Quick Links</h4>
          <p className="muted">
            <a href="/services">Services</a><br/>
            <a href="/portfolio">Portfolio</a><br/>
            <a href="/contact">Contact</a>
          </p>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container">© {new Date().getFullYear()} The Adpro Agency. All rights reserved.</div>
      </div>
    </footer>
  )
}
