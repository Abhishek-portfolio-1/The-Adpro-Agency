export default function Services(){
  const services = [
    {title: 'Brand Strategy & Identity', desc: 'Logo, guidelines, messaging & complete brand kits.'},
    {title: 'Website Design & Development', desc: 'Responsive websites and high-converting landing pages.'},
    {title: 'Social Media Management', desc: 'Content calendars, creatives and community management.'},
    {title: 'Performance Marketing', desc: 'Meta/Google ads, funnels, and analytics setup.'},
    {title: 'Content & Creatives', desc: 'Ad creatives, product shoots, reels and motion graphics.'},
    {title: 'SEO & ASO', desc: 'Organic growth for web & app with data-driven optimization.'},
  ]
  return (
    <main className="container">
      <div className="section-header">
        <h2>Services</h2>
        <p className="muted">Everything you need to launch, grow and scale.</p>
      </div>
      <div className="grid-3">
        {services.map((s, i) => (
          <div className="card" key={i}>
            <h3>{s.title}</h3>
            <p className="muted">{s.desc}</p>
          </div>
        ))}
      </div>
    </main>
  )
}
