import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';

export default function Layout({ children }) {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const nav = [
    { href: '/', label: 'Home' },
    { href: '/about-us', label: 'About' },
    { href: '/mortgage-calculator', label: 'Calculator' },
    { href: '/start', label: 'Start' }
  ];
  return (
    <>
      <header className="site-header">
        <div className="inner container">
          <Link href="/" className="logo" style={{fontWeight:600,fontSize:'1.15rem', letterSpacing:'-.5px'}}>Better<span style={{color:'var(--color-brand)'}}>.clone</span></Link>
          <nav className="primary" aria-label="Main navigation">
            {nav.map(i => <Link key={i.href} href={i.href} className={router.pathname === i.href ? 'active' : ''}>{i.label}</Link>)}
          </nav>
          <button className="mobile-toggle" aria-label="Toggle navigation" onClick={()=>setOpen(o=>!o)}>☰</button>
        </div>
        {open && (
          <div className="mobile-nav container" onClick={()=>setOpen(false)}>
            {nav.map(i => <Link key={i.href} href={i.href}>{i.label}</Link>)}
          </div>
        )}
      </header>
      <main>{children}</main>
      <footer>
        <div className="container">
          <div className="cols">
            <div>
              <h4>Product</h4>
              <a href="/mortgage-calculator">Calculator</a><br/>
              <a href="/start">Get started</a>
            </div>
            <div>
              <h4>Company</h4>
              <a href="/about-us">About us</a><br/>
              <a href="https://nextjs.org" target="_blank" rel="noreferrer">Built with Next.js</a>
            </div>
            <div>
              <h4>Resources</h4>
              <a href="#">Learning center</a><br/>
              <a href="#">FAQ</a>
            </div>
            <div>
              <h4>Legal</h4>
              <a href="#">Terms</a><br/>
              <a href="#">Privacy</a>
            </div>
          </div>
          <small>&copy; {new Date().getFullYear()} Better Clone (Educational). Not affiliated with Better Mortgage. All trademarks belong to their owners.</small>
        </div>
      </footer>
    </>
  );
}
