import { useState } from 'react';
import Layout from '@/components/Layout';

export default function Start() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ price: 400000, propertyType:'Single Family', credit:'720+', email:'', name:'', zip:'', occupancy:'Primary' });

  function update(k, v){ setForm(f=>({...f, [k]: v})); }

  function handleSubmit(e){ e.preventDefault(); setSubmitted(true); }

  return (
    <Layout>
      <section className="hero">
        <div className="container">
          <p className="tagline">Get started</p>
          <h1>Begin your pre-approval journey</h1>
          <p className="lead">Provide a few details so we can outline a hypothetical path toward financing. This is a demo and does not collect or store data.</p>
        </div>
      </section>
      <section style={{padding:'0 0 4rem'}}>
        <div className="container">
          {!submitted && (
            <form className="panel" style={{maxWidth:'680px'}} onSubmit={handleSubmit} aria-describedby="start-desc">
              <h3 style={{marginTop:0}}>Basic Info</h3>
              <p id="start-desc" style={{fontSize:'.8rem', marginTop:'0', color:'var(--color-muted)'}}>Your inputs never leave the browser; this is a local-only simulation.</p>
              <div className="field">
                <label>Estimated purchase price</label>
                <input type="number" value={form.price} onChange={e=>update('price', Number(e.target.value)||0)} />
              </div>
              <div className="inline">
                <div className="field">
                  <label>Property type</label>
                  <select value={form.propertyType} onChange={e=>update('propertyType', e.target.value)}>
                    <option>Single Family</option>
                    <option>Condo</option>
                    <option>Townhome</option>
                    <option>Multi-Unit</option>
                  </select>
                </div>
                <div className="field">
                  <label>Occupancy</label>
                  <select value={form.occupancy} onChange={e=>update('occupancy', e.target.value)}>
                    <option>Primary</option>
                    <option>Secondary</option>
                    <option>Investment</option>
                  </select>
                </div>
              </div>
              <div className="inline">
                <div className="field">
                  <label>Credit score range</label>
                  <select value={form.credit} onChange={e=>update('credit', e.target.value)}>
                    <option>760+</option>
                    <option>720+</option>
                    <option>680-719</option>
                    <option>640-679</option>
                    <option>580-639</option>
                  </select>
                </div>
                <div className="field">
                  <label>ZIP code</label>
                  <input value={form.zip} onChange={e=>update('zip', e.target.value)} required pattern="[0-9]{5}" />
                </div>
              </div>
              <div className="inline">
                <div className="field">
                  <label>Name</label>
                  <input value={form.name} onChange={e=>update('name', e.target.value)} required />
                </div>
                <div className="field">
                  <label>Email</label>
                  <input type="email" value={form.email} onChange={e=>update('email', e.target.value)} required />
                </div>
              </div>
              <div className="field" style={{marginTop:'1.5rem'}}>
                <button className="btn" type="submit">See sample pathway</button>
              </div>
            </form>
          )}
          {submitted && (
            <div className="panel" style={{maxWidth:'680px'}}>
              <h3 style={{marginTop:0}}>Sample next steps</h3>
              <p style={{marginTop:0}}>Based on a <strong>${form.price.toLocaleString()}</strong> {form.propertyType.toLowerCase()} purchase as a <strong>{form.occupancy.toLowerCase()}</strong> residence with credit around <strong>{form.credit}</strong>.</p>
              <ol className="steps" style={{margin:'1.25rem 0 1.75rem'}}>
                <li>Review personalized rate ranges (API integration placeholder).</li>
                <li>Upload income & asset documents securely (not implemented).</li>
                <li>Receive conditional pre-approval letter in minutes.</li>
                <li>Finalize application & lock your rate.</li>
              </ol>
              <button className="btn outline" onClick={()=>setSubmitted(false)}>Edit info</button>
              <a href="/mortgage-calculator" className="btn" style={{marginLeft:'.75rem'}}>Open calculator</a>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
}
