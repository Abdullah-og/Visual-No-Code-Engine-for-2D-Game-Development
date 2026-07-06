import React, { useRef, useEffect, useState } from 'react';

const Stats = () => {
  const ref = useRef(null);
  const [vis, setVis] = useState(false);
  const [c, setC] = useState({ a: 0, b: 0, d: 0 });

  useEffect(() => {
    const obs = new IntersectionObserver(e => { if (e[0].isIntersecting) { setVis(true); obs.disconnect(); } }, { threshold: 0.3 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!vis) return;
    const targets = { a: 60, b: 100, d: 12 };
    const dur = 1800;
    const start = performance.now();
    const tick = now => {
      const p = Math.min((now - start) / dur, 1);
      const e = 1 - Math.pow(1 - p, 3);
      setC({ a: Math.round(targets.a * e), b: Math.round(targets.b * e), d: Math.round(targets.d * e) });
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [vis]);

  const stats = [
    { key: 'a', val: c.a, suffix: '%', label: 'Faster Prototyping', sub: 'vs traditional coding', accent: '#0050d4' },
    { key: 'b', val: c.b, suffix: '%', label: 'Web-Native Platform', sub: 'no install required', accent: '#0891b2' },
    { key: 'd', val: c.d, suffix: 'K+', label: 'Games Created', sub: 'by developers worldwide', accent: '#7c3aed' },
  ];

  

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');
        @keyframes s-up{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}
        .sv .s-a{animation:s-up .65s both}
        .sv .s-a:nth-child(1){animation-delay:.05s}.sv .s-a:nth-child(2){animation-delay:.15s}.sv .s-a:nth-child(3){animation-delay:.25s}.sv .s-a:nth-child(4){animation-delay:.35s}.sv .s-a:nth-child(5){animation-delay:.45s}
        .stat-c{background:#fff;border:1px solid #e8ecf4;border-radius:12px;padding:36px 32px;position:relative;overflow:hidden;transition:transform .25s,box-shadow .25s,border-color .25s}
        .stat-c:hover{transform:translateY(-4px);box-shadow:0 20px 48px rgba(0,0,0,0.09);border-color:transparent}
        .stat-c::after{content:'';position:absolute;bottom:0;left:0;right:0;height:3px;transition:opacity .3s}
        .stat-c:hover::after{opacity:1}
        .mod-tag{display:inline-flex;align-items:center;gap:6px;padding:6px 12px;background:#f1f5f9;border:1px solid #e2e8f0;border-radius:20px;font-size:11px;color:#64748b;font-family:'DM Sans',sans-serif;font-weight:500;transition:all .2s;cursor:default}
        .mod-tag:hover{background:#eff6ff;border-color:#bfdbfe;color:#1d4ed8}
        @keyframes bar-w{from{width:0}to{width:var(--bw)}}
        .bar-run{animation:bar-w 1.6s .4s ease both}
      `}</style>

      <section ref={ref} className={vis ? 'sv' : ''} style={{fontFamily:"'DM Sans',sans-serif",background:'#f8fafc',padding:'110px 48px',position:'relative',overflow:'hidden'}}>
        {/* Subtle dot pattern */}
        <div style={{position:'absolute',inset:0,backgroundImage:'radial-gradient(#cbd5e1 1px,transparent 1px)',backgroundSize:'28px 28px',opacity:.5,pointerEvents:'none'}}/>
        <div style={{position:'absolute',top:0,right:0,width:'600px',height:'400px',background:'linear-gradient(135deg,rgba(99,102,241,0.04) 0%,transparent 60%)',pointerEvents:'none'}}/>

        <div style={{maxWidth:'1200px',margin:'0 auto',position:'relative',zIndex:10}}>

          {/* Heading */}
          <div className="s-a" style={{marginBottom:'72px'}}>
            <div style={{display:'inline-block',padding:'4px 14px',background:'#eff6ff',border:'1px solid #bfdbfe',borderRadius:'20px',fontSize:'11px',color:'#1d4ed8',fontWeight:600,letterSpacing:'.08em',textTransform:'uppercase',marginBottom:'20px'}}>
              Performance Driven
            </div>
            <h2 style={{fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:'52px',color:'#0f172a',lineHeight:1.05,letterSpacing:'-.02em',marginBottom:'14px'}}>
              The Backbone of<br/><span style={{color:'#0050d4'}}>Rapid Development</span>
            </h2>
            <p style={{fontSize:'15px',color:'#64748b',maxWidth:'480px',lineHeight:1.75,fontWeight:300}}>
              Engineered for speed, designed for creators, built entirely for the web.
            </p>
          </div>

          {/* Stat cards */}
          <div className="s-a" style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(280px,1fr))',gap:'20px',marginBottom:'72px'}}>
            {stats.map(({key,val,suffix,label,sub,accent},i)=>(
              <div key={key} className="stat-c" style={{'--ac':accent}}>
                <div style={{position:'absolute',top:0,left:0,right:0,height:'3px',background:`linear-gradient(90deg,${accent},${accent}aa)`}}/>
                <div style={{fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:'64px',lineHeight:1,color:accent,letterSpacing:'-.03em',marginBottom:'8px'}}>
                  {val}{suffix}
                </div>
                <div style={{fontSize:'16px',fontWeight:700,color:'#0f172a',marginBottom:'4px',fontFamily:"'Syne',sans-serif"}}>{label}</div>
                <div style={{fontSize:'13px',color:'#94a3b8',marginBottom:'20px'}}>{sub}</div>
                <div style={{height:'3px',background:'#f1f5f9',borderRadius:'2px',overflow:'hidden'}}>
                  <div className={vis?'bar-run':''} style={{'--bw':key==='a'?'60%':key==='b'?'100%':'80%',height:'100%',background:accent,borderRadius:'2px',width:vis?undefined:'0%'}}/>
                </div>
              </div>
            ))}
          </div>

          

        </div>
      </section>
    </>
  );
};
export default Stats;