import Layout from '@/components/Layout';

export default function About() {
  return (
    <Layout>
      <section className="hero">
        <div className="container">
          <p className="tagline">About this project</p>
          <h1>Reimagining the mortgage UX for learning</h1>
          <p className="lead">This educational clone captures the structural & interaction patterns of a modern mortgage platform without duplicating proprietary brand copy.</p>
        </div>
      </section>
      <section style={{padding:'2rem 0 3rem'}}>
        <div className="container">
          <div className="grid cols-2" style={{alignItems:'start'}}>
            <div className="panel">
              <h3 style={{marginTop:0}}>Goals</h3>
              <p>Show how to build a multi-page Next.js app with reusable layout, responsive design, SCSS styling, and a calculative component that manages complex state.</p>
              <ul>
                <li>Accessible forms & labels</li>
                <li>Fluid layout & mobile nav</li>
                <li>Pure client-side state for calculator</li>
                <li>Paraphrased non-infringing content</li>
              </ul>
            </div>
            <div className="panel">
              <h3 style={{marginTop:0}}>Tech Stack</h3>
              <p>Next.js (pages router), React 18, SCSS modules / global tokens, semantic HTML. No server-side data here, but the structure allows incremental adoption of API routes or server components.</p>
              <p style={{fontSize:'.85rem', color:'var(--color-muted)'}}>Disclaimer: This site is not affiliated with Better Mortgage. Trademarks belong to respective owners.</p>
            </div>
          </div>
        </div>
      </section>
      <section style={{background:'var(--color-bg-alt)', padding:'3rem 0'}}>
        <div className="container">
          <h2 style={{marginTop:0}}>Design Principles</h2>
          <ol className="steps">
            <li>Reduce cognitive friction in financial inputs.</li>
            <li>Surface key numbers quickly (monthly payment, breakdown).</li>
            <li>Keep UI breathable with consistent spacing & scale.</li>
            <li>Adapt gracefully from mobile to desktop.</li>
          </ol>
        </div>
      </section>
    </Layout>
  );
}
