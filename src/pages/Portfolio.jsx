export default function Portfolio(){
  const items = Array.from({length: 6}).map((_,i)=>({
    title: `Project ${i+1}`,
    tag: ['Branding','Website','Ads'][i%3],
    img: `https://picsum.photos/seed/adpro${i}/640/420`
  }))
  return (
    <main className="container">
      <div className="section-header">
        <h2>Portfolio</h2>
        <p className="muted">A small sample of our work. (Replace with your real projects)</p>
      </div>
      <div className="portfolio-grid">
        {items.map((it, idx)=>(
          <div key={idx} className="portfolio-item">
            <img src={it.img} alt={it.title} />
            <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginTop:10}}>
              <strong>{it.title}</strong>
              <span className="chip">{it.tag}</span>
            </div>
          </div>
        ))}
      </div>
    </main>
  )
}
