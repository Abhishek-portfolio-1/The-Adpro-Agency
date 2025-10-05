export default function Contact(){
  return (
    <main>
      <section className="container">
        <div className="section-header">
          <h2>Contact</h2>
          <p className="muted">We usually reply within a few hours.</p>
        </div>
        <div className="grid-3" style={{gridTemplateColumns: '1fr 1fr'}}>
          <div className="card">
            <h3>Start a conversation</h3>
            <p className="muted">
              Phone: <a href="tel:+918287321154">+91 82873 21154</a><br/>
              Email: <a href="mailto:theadproagency@gmail.com">theadproagency@gmail.com</a><br/>
              WhatsApp: <a href="https://wa.me/918287321154" target="_blank" rel="noreferrer">Chat now</a>
            </p>
            <p className="muted">Share a bit about your project and goals.</p>
          </div>
          <form className="card" onSubmit={(e)=>{e.preventDefault(); alert('Thanks! We will contact you shortly.')}}>
            <h3>Request a free proposal</h3>
            <div style={{display:'grid', gap:12}}>
              <input required placeholder="Your Name" style={inputStyle}/>
              <input required placeholder="Email" type="email" style={inputStyle}/>
              <input placeholder="Phone" type="tel" style={inputStyle}/>
              <textarea required placeholder="Project details" rows={5} style={inputStyle}></textarea>
              <button className="btn" type="submit">Send</button>
            </div>
          </form>
        </div>
      </section>
    </main>
  )
}

const inputStyle = {
  padding: '12px 14px',
  borderRadius: '12px',
  border: '1px solid #e6edf5',
  outline: 'none',
  fontSize: '16px'
}
