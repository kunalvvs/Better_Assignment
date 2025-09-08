import Layout from '@/components/Layout';
import dynamic from 'next/dynamic';

const Calculator = dynamic(()=>import('@/components/Calculator'), { ssr: false });

export default function MortgageCalculatorPage() {
  return (
    <Layout>
      <section className="hero">
        <div className="container">
          <p className="tagline">Estimate payments</p>
          <h1>Mortgage Calculator</h1>
          <p className="lead">Enter a few details to approximate a monthly mortgage payment. Adjust sliders and inputs to explore scenarios.</p>
        </div>
      </section>
      <section style={{padding:'0 0 4rem'}}>
        <div className="container">
          <Calculator />
        </div>
      </section>
    </Layout>
  );
}
