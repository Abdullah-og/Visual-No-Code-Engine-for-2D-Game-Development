import React, { useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import showcaseVideo from '../assets/videos/vid 2.mp4';

const GameShowcase = ({ user }) => {
  const navigate = useNavigate();
  const ref = useRef(null);

  useEffect(() => {
    const obs = new IntersectionObserver(e => e.forEach(en => { if (en.isIntersecting) en.target.classList.add('gsv'); }), { threshold: 0.1 });
    ref.current?.querySelectorAll('.gsa').forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const featureRows = [
    { icon: '◈', label: 'Drag & Drop Editor', val: 'Active' },
    { icon: '◉', label: 'Phaser.js Renderer', val: 'WebGL' },
    { icon: '◆', label: 'Physics Engine', val: 'Enabled' },
    { icon: '▣', label: 'Deploy Target', val: 'Browser' },
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@300;400;500;700&family=Oxanium:wght@400;600;700;800&display=swap');
        @keyframes gs-up{from{opacity:0;transform:translateY(22px)}to{opacity:1;transform:translateY(0)}}
        @keyframes scan2{from{top:0}to{top:100%}}
        .gsa{opacity:0;transform:translateY(22px);transition:opacity .65s ease,transform .65s ease}
        .gsa.gsv{opacity:1;transform:translateY(0)}
        .gsa:nth-child(2){transition-delay:.1s}.gsa:nth-child(3){transition-delay:.2s}.gsa:nth-child(4){transition-delay:.3s}
        .scan2{position:absolute;left:0;right:0;height:1px;background:linear-gradient(90deg,transparent,rgba(0,212,255,0.3),transparent);animation:scan2 6s linear infinite;pointer-events:none;z-index:5}
        .feat-tbl-row{display:flex;align-items:center;justify-content:space-between;padding:13px 16px;border-bottom:1px solid #0d1a2d;transition:background .2s}
        .feat-tbl-row:hover{background:rgba(0,212,255,0.04)}
        .feat-tbl-row:last-child{border-bottom:none}
        .btn-gs{display:inline-flex;align-items:center;gap:10px;padding:13px 30px;background:linear-gradient(135deg,#0050d4,#00aaff);border:none;border-radius:3px;color:#fff;font-family:'Oxanium',sans-serif;font-weight:700;font-size:12px;letter-spacing:.14em;text-transform:uppercase;cursor:pointer;overflow:hidden;position:relative;transition:transform .15s,box-shadow .3s}
        .btn-gs::before{content:'';position:absolute;top:0;left:-100%;width:100%;height:100%;background:linear-gradient(90deg,transparent,rgba(255,255,255,0.18),transparent);transition:left .5s}
        .btn-gs:hover::before{left:100%}.btn-gs:hover{transform:translateY(-2px);box-shadow:0 8px 32px rgba(0,150,255,0.4)}
        .deploy-badge{padding:10px 16px;background:rgba(0,255,136,0.06);border:1px solid rgba(0,255,136,0.2);border-radius:4px;display:flex;align-items:center;justify-content:space-between}
      `}</style>

      <section ref={ref} style={{fontFamily:"'JetBrains Mono',monospace",background:'#060a12',padding:'110px 48px',position:'relative',overflow:'hidden'}}>
        <div style={{position:'absolute',inset:0,backgroundImage:'linear-gradient(rgba(0,212,255,0.025)1px,transparent 1px),linear-gradient(90deg,rgba(0,212,255,0.025)1px,transparent 1px)',backgroundSize:'40px 40px',pointerEvents:'none'}}/>
        <div style={{position:'absolute',bottom:'10%',left:0,width:'500px',height:'400px',background:'radial-gradient(circle,rgba(0,70,220,0.08) 0%,transparent 70%)',filter:'blur(50px)',pointerEvents:'none'}}/>

        <div style={{maxWidth:'1200px',margin:'0 auto',position:'relative',zIndex:10}}>

          {/* Heading */}
          <div className="gsa" style={{marginBottom:'64px'}}>
            <div style={{display:'inline-flex',alignItems:'center',gap:'8px',padding:'4px 12px',background:'rgba(0,212,255,0.07)',border:'1px solid rgba(0,212,255,0.2)',borderRadius:'3px',marginBottom:'18px'}}>
              <div style={{width:'5px',height:'5px',borderRadius:'50%',background:'#00d4ff',boxShadow:'0 0 6px #00d4ff'}}/>
              <span style={{fontSize:'9px',color:'#00d4ff',letterSpacing:'.18em',fontWeight:700}}>GAME SHOWCASE</span>
            </div>
            <h2 style={{fontFamily:"'Oxanium',sans-serif",fontWeight:800,fontSize:'52px',color:'#e2f0ff',letterSpacing:'-.01em',lineHeight:1.05,marginBottom:'14px'}}>
              Build Once,<br/><span style={{color:'#00d4ff'}}>Ship Everywhere</span>
            </h2>
            <p style={{fontSize:'13px',color:'#4a7298',lineHeight:1.85,maxWidth:'420px'}}>
              VoidCraft handles cross-platform deployment automatically. Your games run at full performance in any modern browser — zero configuration.
            </p>
          </div>

          <div style={{display:'flex',gap:'64px',alignItems:'flex-start',flexWrap:'wrap'}}>

            {/* Left: video */}
            <div className="gsa" style={{flex:'0 0 50%',minWidth:'300px'}}>
              <div style={{background:'#0d1424',border:'1px solid #1e3a5f',borderBottom:'none',borderRadius:'4px 4px 0 0',padding:'8px 14px',display:'flex',alignItems:'center',justifyContent:'space-between'}}>
                <div style={{display:'flex',gap:'6px'}}>{['#ff5f57','#ffbd2e','#28c840'].map(c=><div key={c} style={{width:'8px',height:'8px',borderRadius:'50%',background:c}}/>)}</div>
                <span style={{fontSize:'10px',color:'#2e4a6a',letterSpacing:'.1em'}}>game_preview.ve</span>
                <span style={{fontSize:'9px',color:'#00d4ff',letterSpacing:'.1em'}}>◈ LIVE</span>
              </div>
              <div style={{position:'relative',border:'1px solid #1e3a5f',overflow:'hidden'}}>
                <div className="scan2"/>
                <video style={{width:'100%',display:'block',aspectRatio:'16/9',objectFit:'cover'}} autoPlay loop muted playsInline>
                  <source src={showcaseVideo} type="video/mp4"/>
                </video>
                <div style={{position:'absolute',inset:0,background:'linear-gradient(180deg,transparent 65%,rgba(6,10,18,0.5) 100%)',pointerEvents:'none'}}/>
              </div>
              <div style={{background:'#0a0f1e',border:'1px solid #1e3a5f',borderTop:'1px solid rgba(0,212,255,0.12)',borderRadius:'0 0 4px 4px',padding:'7px 14px',display:'flex',gap:'20px'}}>
                {['SCORE: 1240','LEVEL: 3','LIVES: 3','TIME: 02:14'].map(t=>(
                  <span key={t} style={{fontSize:'9px',color:'#2e4a6a',letterSpacing:'.1em'}}>{t}</span>
                ))}
              </div>

              {/* Deploy status */}
              <div className="deploy-badge" style={{marginTop:'16px'}}>
                <span style={{fontSize:'11px',color:'#4d7a9e'}}>Deploy status</span>
                <div style={{display:'flex',alignItems:'center',gap:'6px'}}>
                  <div style={{width:'6px',height:'6px',borderRadius:'50%',background:'#00ff88',boxShadow:'0 0 6px #00ff88'}}/>
                  <span style={{fontFamily:"'Oxanium',sans-serif",fontWeight:700,fontSize:'11px',color:'#00ff88',letterSpacing:'.1em'}}>READY</span>
                </div>
              </div>
            </div>

            {/* Right: features + CTA */}
            <div style={{flex:1,minWidth:'260px',display:'flex',flexDirection:'column',gap:'16px'}}>
              <div className="gsa" style={{background:'#0a0f1e',border:'1px solid #1e3a5f',borderRadius:'6px',overflow:'hidden'}}>
                {featureRows.map(({icon,label,val})=>(
                  <div key={label} className="feat-tbl-row">
                    <div style={{display:'flex',alignItems:'center',gap:'10px'}}>
                      <span style={{color:'#00d4ff',fontSize:'11px'}}>{icon}</span>
                      <span style={{fontSize:'12px',color:'#7aa8d4',letterSpacing:'.04em'}}>{label}</span>
                    </div>
                    <span style={{fontFamily:"'Oxanium',sans-serif",fontSize:'10px',fontWeight:700,color:'#00d4ff',letterSpacing:'.1em'}}>{val.toUpperCase()}</span>
                  </div>
                ))}
              </div>

              {/* Testimonial / highlight block */}
              <div className="gsa" style={{padding:'20px',background:'#0a0f1e',border:'1px solid #1e3a5f',borderLeft:'3px solid #00d4ff',borderRadius:'6px'}}>
                <div style={{fontSize:'13px',color:'#7aa8d4',lineHeight:1.7,marginBottom:'12px',fontStyle:'italic'}}>
                  "VoidCraft removed every technical barrier between my ideas and a playable game."
                </div>
                <div style={{fontSize:'10px',color:'#2e4a6a',letterSpacing:'.1em'}}>— Beta User, SZABIST University</div>
              </div>

              <div className="gsa" style={{display:'flex',gap:'10px',flexWrap:'wrap'}}>
                {[{v:'60%',l:'FASTER DEV'},{v:'0',l:'INSTALL'},{v:'∞',l:'PROJECTS'}].map(({v,l})=>(
                  <div key={l} style={{flex:1,minWidth:'80px',background:'#0a0f1e',border:'1px solid #1e3a5f',borderRadius:'4px',padding:'12px',textAlign:'center'}}>
                    <div style={{fontFamily:"'Oxanium',sans-serif",fontWeight:700,fontSize:'22px',color:'#00d4ff'}}>{v}</div>
                    <div style={{fontSize:'8px',color:'#2e4a6a',letterSpacing:'.15em',marginTop:'3px'}}>{l}</div>
                  </div>
                ))}
              </div>

              <div className="gsa">
                <button className="btn-gs" onClick={()=>navigate(user?'/editor/new':'/login')}>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><polygon points="5,3 19,12 5,21"/></svg>
                  START FREE PROJECT
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
export default GameShowcase;