import Hero from '../components/Hero.jsx'

export default function Home(){
  return (
    <main>
      <Hero />
      <section>
        <div className="container section-header">
          <h2>Why choose us</h2>
          <p className="muted">Results-focused, design-first, and easy to work with.</p>
        </div>
        <div className="container grid-3">
          {[
            {title: 'Strategy that works', text: 'Clear goals, smart targeting, measurable outcomes.'},
            {title: 'Design that stands out', text: 'Clean, modern visuals that match your brand.'},
            {title: 'Growth you can track', text: 'Transparent reports and ROI you can see.'},
          ].map((i, idx) => (
            <div className="card" key={idx}>
              <h3>{i.title}</h3>
              <p className="muted">{i.text}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}
