import React, { useRef, useEffect } from 'react';

const LogicPreview = () => {
  const ref = useRef(null);
  useEffect(() => {
    const obs = new IntersectionObserver(e => e.forEach(en => { if (en.isIntersecting) en.target.classList.add('lv'); }), { threshold: 0.1 });
    ref.current?.querySelectorAll('.la').forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const rules = [
    { cLabel:'CONDITION', cText:'Player collides with "Coin"', cColor:'#00d4ff', cBg:'rgba(0,212,255,0.06)',
      aLabel:'ACTION', aText:'Play sound "Collect" — Score +10', aColor:'#00ff88', aBg:'rgba(0,255,136,0.06)' },
    { cLabel:'CONDITION', cText:'Player health reaches zero', cColor:'#ffa500', cBg:'rgba(255,165,0,0.06)',
      aLabel:'ACTION', aText:'Trigger Game Over screen', aColor:'#ff6b6b', aBg:'rgba(255,107,107,0.06)' },
    { cLabel:'TIMER', cText:'Every 3 seconds elapsed', cColor:'#a78bfa', cBg:'rgba(167,139,250,0.06)',
      aLabel:'ACTION', aText:'Spawn enemy at waypoint_01', aColor:'#00d4ff', aBg:'rgba(0,212,255,0.06)' },
  ];

  const pillars = [
    { icon:'◈', title:'Event-Driven Logic', desc:'Every behavior is triggered by game events — collision, timer, keypress, or custom.' },
    { icon:'◉', title:'Dropdown Rule Builder', desc:'Select conditions and actions from visual menus. No syntax to memorize.' },
    { icon:'◆', title:'Timer-Based Events', desc:'Schedule actions after delays or intervals without complex state machines.' },
    { icon:'▣', title:'Object Interaction Rules', desc:'Define interactions between any two objects with a few clicks.' },
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@300;400;500;700&family=Oxanium:wght@400;600;700;800&display=swap');
        @keyframes la-up{from{opacity:0;transform:translateY(22px)}to{opacity:1;transform:translateY(0)}}
        .la{opacity:0;transform:translateY(22px);transition:opacity .65s ease,transform .65s ease}
        .la.lv{opacity:1;transform:translateY(0)}
        .la:nth-child(2){transition-delay:.1s}.la:nth-child(3){transition-delay:.2s}.la:nth-child(4){transition-delay:.3s}.la:nth-child(5){transition-delay:.4s}
        .rule-blk{background:#080e1a;border:1px solid #1e3a5f;border-radius:5px;overflow:hidden;transition:border-color .2s,transform .2s;margin-bottom:10px}
        .rule-blk:hover{border-color:rgba(0,212,255,0.3);transform:translateX(3px)}
        .rule-row{padding:11px 15px;display:flex;align-items:center;gap:12px}
        .r-label{font-size:8px;font-weight:700;letter-spacing:.18em;padding:2px 8px;border-radius:2px;flex-shrink:0;font-family:'Oxanium',sans-serif}
        .pillar-row{padding:16px;border-bottom:1px solid #0d1a2d;display:flex;gap:14px;transition:background .2s}
        .pillar-row:hover{background:rgba(0,212,255,0.03)}
        .pillar-row:last-child{border-bottom:none}
        .add-rule{padding:10px 15px;border:1px dashed #1e3a5f;border-radius:4px;display:flex;align-items:center;gap:10px;cursor:pointer;transition:all .2s}
        .add-rule:hover{border-color:rgba(0,212,255,0.4);background:rgba(0,212,255,0.03)}
      `}</style>

      <section ref={ref} style={{fontFamily:"'JetBrains Mono',monospace",background:'#070b13',padding:'110px 48px',position:'relative',overflow:'hidden'}}>
        <div style={{position:'absolute',inset:0,backgroundImage:'linear-gradient(rgba(0,212,255,0.03)1px,transparent 1px),linear-gradient(90deg,rgba(0,212,255,0.03)1px,transparent 1px)',backgroundSize:'40px 40px',pointerEvents:'none'}}/>
        <div style={{position:'absolute',top:'40%',right:0,width:'400px',height:'400px',background:'radial-gradient(circle,rgba(0,60,200,0.08) 0%,transparent 70%)',filter:'blur(40px)',pointerEvents:'none'}}/>

        <div style={{maxWidth:'1200px',margin:'0 auto',position:'relative',zIndex:10}}>

          <div className="la" style={{marginBottom:'64px'}}>
            <div style={{display:'inline-flex',alignItems:'center',gap:'8px',padding:'4px 12px',background:'rgba(0,212,255,0.07)',border:'1px solid rgba(0,212,255,0.2)',borderRadius:'3px',marginBottom:'18px'}}>
              <div style={{width:'5px',height:'5px',borderRadius:'50%',background:'#00d4ff',boxShadow:'0 0 6px #00d4ff'}}/>
              <span style={{fontSize:'9px',color:'#00d4ff',letterSpacing:'.18em',fontWeight:700}}>VISUAL LOGIC BUILDER</span>
            </div>
            <h2 style={{fontFamily:"'Oxanium',sans-serif",fontWeight:800,fontSize:'52px',color:'#e2f0ff',letterSpacing:'-.01em',lineHeight:1.05,marginBottom:'14px'}}>
              Build Game Rules<br/><span style={{color:'#00d4ff'}}>Without Code</span>
            </h2>
            <p style={{fontSize:'13px',color:'#4a7298',lineHeight:1.85,maxWidth:'440px'}}>
              An event-driven system that makes complex logic clear, fast, and completely error-free. Build anything — visually.
            </p>
          </div>

          <div style={{display:'flex',gap:'64px',alignItems:'flex-start',flexWrap:'wrap'}}>

            {/* Left: event sheet */}
            <div className="la" style={{flex:'0 0 48%',minWidth:'300px'}}>
              <div style={{background:'#0a0f1e',border:'1px solid #1e3a5f',borderRadius:'6px',overflow:'hidden'}}>
                <div style={{padding:'9px 14px',background:'#070b13',borderBottom:'1px solid #1e3a5f',display:'flex',alignItems:'center',justifyContent:'space-between'}}>
                  <div style={{display:'flex',gap:'6px'}}>{['#ff5f57','#ffbd2e','#28c840'].map(c=><div key={c} style={{width:'8px',height:'8px',borderRadius:'50%',background:c}}/>)}</div>
                  <span style={{fontSize:'10px',color:'#2e4a6a',letterSpacing:'.1em'}}>Event_Sheet_01.ve</span>
                  <span style={{fontSize:'9px',color:'#00d4ff',letterSpacing:'.1em'}}>3 RULES ACTIVE</span>
                </div>
                <div style={{padding:'16px'}}>
                  {rules.map((r,i)=>(
                    <div key={i} className="rule-blk">
                      <div className="rule-row" style={{background:r.cBg,borderLeft:`3px solid ${r.cColor}`}}>
                        <span className="r-label" style={{background:`${r.cColor}18`,color:r.cColor}}>{r.cLabel}</span>
                        <span style={{fontSize:'12px',color:'#c4d9ee'}}>{r.cText}</span>
                      </div>
                      <div style={{padding:'3px 15px',display:'flex',alignItems:'center'}}>
                        <svg width="10" height="10" viewBox="0 0 10 12" fill="none"><path d="M5 1v10M2 8l3 3 3-3" stroke="#1e3a5f" strokeWidth="1.5" strokeLinecap="round"/></svg>
                      </div>
                      <div className="rule-row" style={{background:r.aBg,borderLeft:`3px solid ${r.aColor}`,marginLeft:'20px'}}>
                        <span className="r-label" style={{background:`${r.aColor}18`,color:r.aColor}}>{r.aLabel}</span>
                        <span style={{fontSize:'12px',color:'#c4d9ee'}}>{r.aText}</span>
                      </div>
                    </div>
                  ))}
                  <div className="add-rule">
                    <span style={{fontSize:'18px',color:'#1e3a5f',lineHeight:1}}>+</span>
                    <span style={{fontSize:'10px',color:'#2e4a6a',letterSpacing:'.12em'}}>ADD NEW RULE</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: pillars + no-code badge */}
            <div style={{flex:1,minWidth:'280px',display:'flex',flexDirection:'column',gap:'16px'}}>
              <div className="la" style={{background:'#0a0f1e',border:'1px solid #1e3a5f',borderRadius:'6px',overflow:'hidden'}}>
                {pillars.map(({icon,title,desc})=>(
                  <div key={title} className="pillar-row">
                    <span style={{color:'#00d4ff',fontSize:'12px',flexShrink:0,marginTop:'2px'}}>{icon}</span>
                    <div>
                      <div style={{fontSize:'11px',fontWeight:700,color:'#e2f0ff',letterSpacing:'.1em',marginBottom:'3px',textTransform:'uppercase'}}>{title}</div>
                      <div style={{fontSize:'11px',color:'#3d6080',lineHeight:1.6}}>{desc}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="la" style={{background:'#0a0f1e',border:'1px solid #1e3a5f',borderRadius:'6px',padding:'20px'}}>
                {['Modular Component System','Real-time Asset Management','Instant Browser Deployment'].map(item=>(
                  <div key={item} style={{display:'flex',alignItems:'center',gap:'10px',marginBottom:'12px',lastChild:{marginBottom:0}}}>
                    <div style={{width:'18px',height:'18px',borderRadius:'3px',background:'rgba(0,212,255,0.1)',border:'1px solid rgba(0,212,255,0.25)',display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0}}>
                      <svg width="8" height="7" viewBox="0 0 10 8" fill="none"><path d="M1 4l3 3 5-6" stroke="#00d4ff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                    </div>
                    <span style={{fontSize:'12px',color:'#7aa8d4',letterSpacing:'.04em'}}>{item}</span>
                  </div>
                ))}
              </div>

              <div className="la" style={{padding:'18px 20px',background:'linear-gradient(135deg,rgba(0,80,212,0.12),rgba(0,212,255,0.08))',border:'1px solid rgba(0,212,255,0.18)',borderRadius:'6px',display:'flex',justifyContent:'space-between',alignItems:'center'}}>
                <div>
                  <div style={{fontFamily:"'Oxanium',sans-serif",fontWeight:800,fontSize:'24px',color:'#00d4ff'}}>NO CODE</div>
                  <div style={{fontSize:'9px',color:'#3d6080',letterSpacing:'.15em',marginTop:'2px',textTransform:'uppercase'}}>Required to build games</div>
                </div>
                <div style={{textAlign:'right'}}>
                  <div style={{fontFamily:"'Oxanium',sans-serif",fontWeight:700,fontSize:'13px',color:'#00ff88',letterSpacing:'.1em'}}>100% VISUAL</div>
                  <div style={{fontSize:'9px',color:'#2e4a6a',letterSpacing:'.08em',marginTop:'2px',textTransform:'uppercase'}}>Workflow</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
export default LogicPreview;