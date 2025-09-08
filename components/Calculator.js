import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/router';

function fmt(num) {
  return num.toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 0 });
}

export default function Calculator() {
  const router = useRouter();
  const queryTax = router.query.taxes ? Number(router.query.taxes) : 300; // monthly tax

  const [price, setPrice] = useState(350000);
  const [downPct, setDownPct] = useState(20);
  const [rate, setRate] = useState(6.25); // annual percentage
  const [term, setTerm] = useState(30);
  const [taxes, setTaxes] = useState(queryTax);
  const [insurance, setInsurance] = useState(120); // monthly
  const [hoa, setHoa] = useState(0);
  const [showDollarDown, setShowDollarDown] = useState(false);

  useEffect(()=>{ if(router.query.taxes){ setTaxes(queryTax);} }, [router.query.taxes]);

  const downPayment = useMemo(()=> showDollarDown ? downPct : price * (downPct/100), [price, downPct, showDollarDown]);
  const loanAmount = Math.max(price - downPayment, 0);
  const monthlyRate = rate / 100 / 12;
  const n = term * 12;
  const principalAndInterest = monthlyRate === 0 ? loanAmount / n : (loanAmount * monthlyRate * (1+monthlyRate)**n) / ((1+monthlyRate)**n - 1);
  const totalMonthly = principalAndInterest + taxes + insurance + hoa;

  const affordability = loanAmount > 0 ? (price / (principalAndInterest ? principalAndInterest * 12 : 1)) : 0;

  return (
    <div className="calculator-grid">
      <form className="panel" onSubmit={e=>e.preventDefault()} aria-describedby="calc-desc">
        <h3>Mortgage Calculator</h3>
        <p id="calc-desc" style={{marginTop:'0', fontSize:'.85rem', color:'var(--color-muted)'}}>Adjust the inputs to estimate a monthly mortgage payment. Values are illustrative only.</p>
        <div className="field">
          <label>Home price (${fmt(price)})</label>
          <input type="range" min={50000} max={1500000} step={5000} value={price} onChange={e=>setPrice(Number(e.target.value))} />
          <input type="number" value={price} onChange={e=>setPrice(Number(e.target.value)||0)} />
        </div>
        <div className="field">
          <label style={{display:'flex', justifyContent:'space-between', width:'100%'}}>
            <span>Down payment {showDollarDown ? `$${fmt(downPayment)}` : `(${downPct}%)`}</span>
            <button type="button" className="btn outline" style={{padding:'.3rem .6rem', fontSize:'.7rem'}} onClick={()=>{
              if(showDollarDown){ // switching to percent
                const pct = price ? (downPct / price) * 100 : 0;
                setDownPct(Math.round(pct));
                setShowDollarDown(false);
              } else {
                setDownPct(downPayment); // store dollar inside downPct state when toggled
                setShowDollarDown(true);
              }
            }}>{showDollarDown ? '% mode' : '$ mode'}</button>
          </label>
          {showDollarDown ? (
            <input type="number" value={downPct} onChange={e=>setDownPct(Number(e.target.value)||0)} />
          ) : (
            <input type="number" value={downPct} onChange={e=>setDownPct(Number(e.target.value)||0)} />
          )}
        </div>
        <div className="inline">
          <div className="field">
            <label>Interest rate (%)</label>
            <input type="number" step={0.01} value={rate} onChange={e=>setRate(Number(e.target.value)||0)} />
          </div>
          <div className="field">
            <label>Term (years)</label>
            <select value={term} onChange={e=>setTerm(Number(e.target.value))}>
              <option value={30}>30-year</option>
              <option value={20}>20-year</option>
              <option value={15}>15-year</option>
              <option value={10}>10-year</option>
            </select>
          </div>
        </div>
        <div className="inline">
          <div className="field">
            <label>Taxes (monthly)</label>
            <input type="number" value={taxes} onChange={e=>setTaxes(Number(e.target.value)||0)} />
          </div>
          <div className="field">
            <label>Insurance (monthly)</label>
            <input type="number" value={insurance} onChange={e=>setInsurance(Number(e.target.value)||0)} />
          </div>
        </div>
        <div className="field">
          <label>HOA (monthly)</label>
            <input type="number" value={hoa} onChange={e=>setHoa(Number(e.target.value)||0)} />
        </div>
        <div className="field" style={{marginTop:'1.25rem'}}>
          <button className="btn" type="button" onClick={()=>{
            setPrice(350000); setDownPct(20); setRate(6.25); setTerm(30); setTaxes(300); setInsurance(120); setHoa(0); setShowDollarDown(false);
          }}>Reset</button>
        </div>
      </form>
      <div className="result-box">
        <h2>Estimated Payment</h2>
        <div className="result-metric">${fmt(totalMonthly.toFixed(0))}<span style={{fontSize:'1rem', fontWeight:400}}> /mo</span></div>
        <div className="breakdown">
          <div className="breakdown-row"><span>Principal & Interest</span><span>${fmt(principalAndInterest.toFixed(0))}</span></div>
          <div className="breakdown-row"><span>Taxes</span><span>${fmt(taxes)}</span></div>
            <div className="breakdown-row"><span>Insurance</span><span>${fmt(insurance)}</span></div>
          {hoa > 0 && <div className="breakdown-row"><span>HOA</span><span>${fmt(hoa)}</span></div>}
        </div>
        <p className="small-muted">This is an educational estimate. Actual payments depend on final loan terms, taxes, insurance, underwriting, and other factors. This tool does not constitute a loan offer or commitment.</p>
        <div style={{marginTop:'1.25rem'}}>
          <a href="/start" className="btn">Start pre-approval</a>
        </div>
        <div style={{marginTop:'2rem'}}>
          <h4 style={{margin:'0 0 .5rem'}}>Key Figures</h4>
          <div style={{fontSize:'.9rem', display:'grid', gap:'.4rem'}}>
            <div>Home price: <strong>${fmt(price)}</strong></div>
            <div>Down payment: <strong>${fmt(downPayment.toFixed(0))} ({Math.round(downPayment/price*100)||0}%)</strong></div>
            <div>Loan amount: <strong>${fmt(loanAmount.toFixed(0))}</strong></div>
            <div>Rate: <strong>{rate}%</strong></div>
            <div>Term: <strong>{term} yrs</strong></div>
            <div>Est. yearly P&I: <strong>${fmt((principalAndInterest*12).toFixed(0))}</strong></div>
          </div>
        </div>
      </div>
    </div>
  );
}
