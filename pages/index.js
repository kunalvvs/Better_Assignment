import Layout from '@/components/Layout';
import Link from 'next/link';

export default function Home() {
  return (
    <Layout>
      <section className="hero hero-gradient">
        <div className="container">
          <p className="tagline">A clearer mortgage journey</p>
          <h1>Home financing made simpler & faster</h1>
          <p className="lead">Explore rates, estimate payments, and move toward homeownership with a modern, transparent experience inspired by digital-first lenders.</p>
          <div style={{display:'flex', gap:'1rem', flexWrap:'wrap'}}>
            <Link href="/start" className="btn">Get started</Link>
            <Link href="/mortgage-calculator" className="btn outline">Estimate payment</Link>
          </div>
        </div>
      </section>
      <section style={{padding:'3rem 0'}}>
        <div className="container">
          <div className="media-block">
            <div>
              <h2 style={{marginTop:0}}>What this clone demonstrates</h2>
              <p>A lightweight educational implementation of a multi-page Next.js app: routing, a responsive layout, a mortgage calculator, and forms. Content is paraphrased to respect original intellectual property.</p>
              <ul className="steps">
                <li>Fast client-side navigation</li>
                <li>Responsive design system</li>
                <li>Interactive financial calculations</li>
                <li>Accessible form controls</li>
              </ul>
            </div>
            <div className="panel" style={{background:'#f0faf6'}}>
              <h3 style={{marginTop:0}}>Mortgage snapshot</h3>
              <p style={{marginTop:0}}>Use our calculator to model different scenarios. Adjust price, down payment, rate, and term to see how monthly costs change.</p>
              <Link href="/mortgage-calculator" className="btn">Try Calculator</Link>
            </div>
          </div>
        </div>
      </section>
      <section style={{background:'var(--color-bg-alt)', padding:'3.5rem 0'}}>
        <div className="container">
          <h2 style={{marginTop:0}}>Why a modern approach matters</h2>
          <div className="cards" style={{marginTop:'1.5rem'}}>
            {[
              { title:'Clarity', text:'Straightforward inputs & real-time mortgage payment math.' },
              { title:'Speed', text:'Pre-approval style form to simulate next steps.' },
              { title:'Responsiveness', text:'Mobile-first layout with adaptive components.' },
              { title:'Extensibility', text:'Structured to add APIs (e.g. live rates) later.' }
            ].map(c=> (
              <div key={c.title} className="card">
                <div className="badge">Feature</div>
                <h3 style={{margin:'0 0 .25rem'}}>{c.title}</h3>
                <p style={{margin:0}}>{c.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
