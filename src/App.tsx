// ============================================================
//  TISA HUGS — Pixel Art Edition
//  Paste into src/App.jsx in CodeSandbox (React template)
//  then change "export default function TisaHugs" → "App"
// ============================================================

import { useState, useEffect, useRef, useCallback } from "react";

// ── CONFIG ───────────────────────────────────────────────────
const CONFIG = {
  videos: [
    "https://res.cloudinary.com/dgnibxmer/video/upload/v1776889644/Submission_from_SAGE_in_Poultney_Vermont_ldh64v.mp4",
    "https://res.cloudinary.com/dgnibxmer/video/upload/v1776889564/Submission_from_%E7%8E%8B%E3%81%A3%E3%81%95%E3%82%93_in_Honolulu_HI_lk6b7n.mp4",
    "https://res.cloudinary.com/dgnibxmer/video/upload/v1776889564/Submission_from_Marcelo_in_Uruguay_avu1oo.mp4",
    "https://res.cloudinary.com/dgnibxmer/video/upload/v1776889563/Submission_from_Darcie_in_Stockholm_Sweden_x6yrkw.mp4",
    "https://res.cloudinary.com/dgnibxmer/video/upload/v1776889563/Submission_Jolene_in_Mississippi_xsidu8.mp4",
    "https://res.cloudinary.com/dgnibxmer/video/upload/v1776889563/Submission_from_Kemas__Gery__Ditto__Seno__Andrea__Rami__Devany_a_up94an.mp4",
    "https://res.cloudinary.com/dgnibxmer/video/upload/v1776889563/Hug_from_Myliane_fb7n4o.mp4",
    "https://res.cloudinary.com/dgnibxmer/video/upload/v1776889562/Hugs_from_Diana_in_Poland_k6uonf.mp4",
    "https://res.cloudinary.com/dgnibxmer/video/upload/v1776889561/Submission_from_Tony_in_Germany_z1tgex.mp4",
    "https://res.cloudinary.com/dgnibxmer/video/upload/v1776889560/Submission_from_Shige_and_Ralph_in_Tokyo_Japan_jrjbt3.mp4",
    "https://res.cloudinary.com/dgnibxmer/video/upload/v1776889560/Submission_from_Brett_in_Australia_zmuib7.mp4",
    "https://res.cloudinary.com/dgnibxmer/video/upload/v1776889558/Submission_from_Marc_Andr%C3%A9_and_Elizabeth_in_Port_au_Prince__Hait_afgpaj.mp4",
    "https://res.cloudinary.com/dgnibxmer/video/upload/v1776889540/Submission_from_Leonie_and_Julian_in_Berlin_Germany_pgz24o.mp4",
  ],
  audio: "https://res.cloudinary.com/dgnibxmer/video/upload/v1776890986/Tere_Bin_-_Rabbi_Shergill_youtube_bop9mn.mp4",
  audioVolume: 0.18,
  instagramUrl: "https://www.instagram.com/_sachinnnnn._?igsh=dHAzMzJrbmNwazZj",
};
// ─────────────────────────────────────────────────────────────

// ── TISA PIXEL LOGO ───────────────────────────────────────────
// 19×19 grid faithfully recreating: circle ring + upper light leaf + lower dark leaf
// Each cell = 1 pixel square. R=ring, T=top-leaf, B=bottom-leaf
function TisaLogoPixel({ size = 96 }) {
  const N = 19;
  const c = size / N;

  // Circle ring — traced around a 19×19 grid (radius ~8.5, centre 9,9)
  const ring = new Set([
    "2,6","2,7","2,8","2,9","2,10","2,11","2,12",
    "3,4","3,5","3,13","3,14",
    "4,3","4,4","4,14","4,15",
    "5,2","5,3","5,15","5,16",
    "6,2","6,16",
    "7,1","7,2","7,16","7,17",
    "8,1","8,17",
    "9,1","9,17",
    "10,1","10,17",
    "11,1","11,2","11,16","11,17",
    "12,2","12,16",
    "13,2","13,3","13,15","13,16",
    "14,3","14,4","14,14","14,15",
    "15,4","15,5","15,13","15,14",
    "16,6","16,7","16,8","16,9","16,10","16,11","16,12",
  ]);

  // Upper leaf — eye/almond shape, centred vertically at row 7–9
  // Light sage green, horizontally centred
  const leafT = new Set([
    "7,7","7,8","7,9","7,10","7,11",
    "8,6","8,7","8,8","8,9","8,10","8,11","8,12",
    "9,7","9,8","9,9","9,10","9,11",
  ]);

  // Lower leaf — same shape, darker, rows 10–12
  const leafB = new Set([
    "10,7","10,8","10,9","10,10","10,11",
    "11,6","11,7","11,8","11,9","11,10","11,11","11,12",
    "12,7","12,8","12,9","12,10","12,11",
  ]);

  const cells = [];
  for (let r = 0; r < N; r++) {
    for (let col = 0; col < N; col++) {
      const k = `${r},${col}`;
      let fill = null;
      if (ring.has(k))  fill = "#5e7f48";
      else if (leafT.has(k)) fill = "#9ac876";
      else if (leafB.has(k)) fill = "#5e7f48";
      if (fill) cells.push(
        <rect key={k} x={col * c} y={r * c} width={c} height={c} fill={fill} />
      );
    }
  }
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}
      style={{ imageRendering: "pixelated", display: "block" }}>
      {cells}
    </svg>
  );
}

// ── PIXEL HEART ───────────────────────────────────────────────
function PixelHeart({ color = "#f0f0e0", size = 7 }) {
  const s = size;
  const map = [
    [0,1,0,1,0],
    [1,1,1,1,1],
    [1,1,1,1,1],
    [0,1,1,1,0],
    [0,0,1,0,0],
  ];
  return (
    <svg width={s*5} height={s*5} style={{ imageRendering:"pixelated", flexShrink:0, display:"block" }}>
      {map.map((row,y) => row.map((on,x) =>
        on ? <rect key={`${x}-${y}`} x={x*s} y={y*s} width={s} height={s} fill={color}/> : null
      ))}
    </svg>
  );
}

// ── PIXEL STAR (for floating animations) ─────────────────────
function PixelStar({ color = "#f0f0e0", size = 4 }) {
  const s = size;
  // 5×5 star pixel map
  const map = [
    [0,0,1,0,0],
    [0,1,1,1,0],
    [1,1,1,1,1],
    [0,1,1,1,0],
    [0,0,1,0,0],
  ];
  return (
    <svg width={s*5} height={s*5} style={{ imageRendering:"pixelated", display:"block" }}>
      {map.map((row,y) => row.map((on,x) =>
        on ? <rect key={`${x}-${y}`} x={x*s} y={y*s} width={s} height={s} fill={color}/> : null
      ))}
    </svg>
  );
}

// ── PIXEL INSTAGRAM ICON (icon only, very small) ──────────────
// Clean 7×7 camera outline
function PixelInsta({ size = 4 }) {
  const s = size;
  const map = [
    [1,1,1,1,1,1,1],
    [1,0,0,0,0,0,1],
    [1,0,1,1,1,0,1],
    [1,0,1,0,1,0,1],
    [1,0,1,1,1,0,1],
    [1,0,0,0,0,1,0],
    [1,1,1,1,1,0,0],
  ];
  return (
    <svg width={s*7} height={s*7} style={{ imageRendering:"pixelated", display:"block", flexShrink:0 }}>
      {map.map((row,y) => row.map((on,x) =>
        on ? <rect key={`${x}-${y}`} x={x*s} y={y*s} width={s} height={s} fill="#9ac876"/> : null
      ))}
      {/* dot top-right */}
      <rect x={5*s} y={0} width={s} height={s} fill="#9ac876"/>
    </svg>
  );
}

// ── BLINKING TEXT ─────────────────────────────────────────────
function Blink({ children, ms = 600 }) {
  const [v, setV] = useState(true);
  useEffect(() => { const t = setInterval(() => setV(x => !x), ms); return () => clearInterval(t); }, [ms]);
  return <span style={{ opacity: v ? 1 : 0 }}>{children}</span>;
}

// ── PIXEL CURSOR (desktop) ────────────────────────────────────
function PixelCursor({ pos }) {
  const pts = [
    [0,0],[0,1],[0,2],[0,3],[0,4],[0,5],[0,6],[0,7],[0,8],[0,9],
    [1,1],[1,2],[1,3],[1,4],[1,5],[1,6],[1,7],[1,8],
    [2,2],[2,3],[2,4],[2,5],[2,6],
    [3,3],[3,4],[3,5],
    [4,4],[4,5],
    [3,6],[3,7],[4,6],[4,7],[4,8],[5,6],[5,7],[5,8],
  ];
  return (
    <div style={{ position:"fixed", left:pos.x, top:pos.y, pointerEvents:"none", zIndex:9999, transform:"translate(-1px,-1px)" }}>
      <svg width={16} height={20} style={{ imageRendering:"pixelated" }}>
        {pts.map(([x,y],i) => <rect key={i} x={x*2} y={y*2} width={2} height={2} fill="#f0f0e0"/>)}
      </svg>
    </div>
  );
}

// ── PIXEL BUTTON ──────────────────────────────────────────────
function PixelBtn({ children, onClick, fs = "clamp(0.36rem,1.3vw,0.52rem)" }) {
  const [h, setH] = useState(false);
  return (
    <button onClick={onClick} onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}
      style={{
        fontFamily:"'Press Start 2P',monospace", fontSize:fs,
        color: h ? "#0a0a0a" : "#f0f0e0",
        background: h ? "#f0f0e0" : "transparent",
        border:"2px solid #f0f0e0",
        padding:"0.45rem 0.65rem",
        cursor:"pointer", letterSpacing:"0.04em",
        whiteSpace:"nowrap", lineHeight:1.2, flexShrink:0,
        touchAction:"manipulation",
      }}>
      {children}
    </button>
  );
}

// ── FLOATING PIXEL PARTICLES (landing screen ambience) ────────
const PARTICLE_COUNT = 18;
function makeParticle(i) {
  const types  = ["heart","star","dot"];
  const type   = types[i % 3];
  const x      = 5 + (i * 53) % 90;          // % of screen width
  const delay  = (i * 0.7) % 6;
  const dur    = 7 + (i * 1.3) % 6;
  const size   = 3 + (i % 3);
  const colors = ["#9ac876","#6b8e53","#f0f0e0","#aaaaaa"];
  const color  = colors[i % colors.length];
  return { type, x, delay, dur, size, color };
}
const PARTICLES = Array.from({ length: PARTICLE_COUNT }, (_, i) => makeParticle(i));

function FloatingParticles() {
  return (
    <div style={{ position:"absolute", inset:0, overflow:"hidden", pointerEvents:"none", zIndex:1 }}>
      {PARTICLES.map((p, i) => (
        <div key={i} style={{
          position:"absolute",
          left:`${p.x}%`,
          bottom:"-40px",
          animation:`floatUp ${p.dur}s ${p.delay}s infinite linear`,
          opacity: 0,
        }}>
          {p.type === "heart" && <PixelHeart color={p.color} size={p.size} />}
          {p.type === "star"  && <PixelStar  color={p.color} size={p.size} />}
          {p.type === "dot"   && (
            <div style={{ width:p.size*2, height:p.size*2, background:p.color, imageRendering:"pixelated" }}/>
          )}
        </div>
      ))}
    </div>
  );
}

// ── CORNER PIXEL DECORATION ───────────────────────────────────
// Small decorative pixel brackets in screen corners (landing only)
function CornerDeco() {
  const bracket = { position:"absolute", width:20, height:20, pointerEvents:"none" };
  const line = (w,h,top,left) => <div style={{ position:"absolute", top, left, width:w, height:h, background:"#2e2e2a" }}/>;
  const Corner = ({ style }) => (
    <div style={{ ...bracket, ...style }}>
      {line(12,2,0,0)}{line(2,12,0,0)}
    </div>
  );
  return (
    <>
      <Corner style={{ top:12, left:12 }}/>
      <Corner style={{ top:12, right:12, transform:"scaleX(-1)" }}/>
      <Corner style={{ bottom:12, left:12, transform:"scaleY(-1)" }}/>
      <Corner style={{ bottom:12, right:12, transform:"scale(-1)" }}/>
    </>
  );
}

// ── SCANLINE PIXEL TICKER (bottom of landing) ─────────────────
// Scrolling pixel text "· TISA HUGS · FROM AROUND THE WORLD ·"
function PixelTicker() {
  const text = "· TISA HUGS · FROM AROUND THE WORLD · MADE WITH LOVE · ";
  return (
    <div style={{
      position:"absolute", bottom:0, left:0, right:0,
      overflow:"hidden", height:"18px",
      borderTop:"1px solid #1e1e1c",
      background:"rgba(0,0,0,0.5)",
    }}>
      <div style={{
        display:"inline-block",
        whiteSpace:"nowrap",
        animation:"ticker 22s linear infinite",
        fontFamily:"'Press Start 2P',monospace",
        fontSize:"0.28rem",
        color:"#2e2e2a",
        lineHeight:"18px",
        paddingLeft:"100%",
        letterSpacing:"0.12em",
      }}>
        {text}{text}
      </div>
    </div>
  );
}

// ═════════════════════════════════════════════════════════════
//  MAIN APP
// ═════════════════════════════════════════════════════════════
export default function App() {
  const [started, setStarted]           = useState(false);
  const [paused, setPaused]             = useState(false);
  const [muted, setMuted]               = useState(false);
  const [currentIdx, setCurrentIdx]     = useState(0);
  const [showControls, setShowControls] = useState(true);
  const [startHov, setStartHov]         = useState(false);
  const [isMobile, setIsMobile]         = useState(false);
  const [cursorPos, setCursorPos]       = useState({ x:-300, y:-300 });

  const videoARef     = useRef(null);
  const videoBRef     = useRef(null);
  const audioRef      = useRef(null);
  const activeSlot    = useRef("A");
  const idleTimer     = useRef(null);
  const currentIdxRef = useRef(0);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 640);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  useEffect(() => {
    if (isMobile) return;
    const fn = (e) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
      setShowControls(true);
      clearTimeout(idleTimer.current);
      if (started) idleTimer.current = setTimeout(() => setShowControls(false), 3000);
    };
    window.addEventListener("mousemove", fn);
    return () => { window.removeEventListener("mousemove", fn); clearTimeout(idleTimer.current); };
  }, [isMobile, started]);

  useEffect(() => {
    if (!isMobile || !started) return;
    const fn = () => {
      setShowControls(true);
      clearTimeout(idleTimer.current);
      idleTimer.current = setTimeout(() => setShowControls(false), 3000);
    };
    window.addEventListener("touchstart", fn);
    return () => { window.removeEventListener("touchstart", fn); clearTimeout(idleTimer.current); };
  }, [isMobile, started]);

  const getActive = () => activeSlot.current === "A" ? videoARef.current : videoBRef.current;
  const getIdle   = () => activeSlot.current === "A" ? videoBRef.current : videoARef.current;

  const advanceTo = useCallback((idx) => {
    const active   = getActive();
    const incoming = getIdle();
    const ni = (idx + 1) % CONFIG.videos.length;
    incoming.src = CONFIG.videos[idx];
    incoming.load();
    incoming.style.opacity = "0";
    incoming.style.transition = "opacity 0.6s";
    active.style.transition = "opacity 0.6s";
    incoming.oncanplay = () => {
      incoming.play().catch(()=>{});
      incoming.style.opacity = "1";
      active.style.opacity   = "0";
      setTimeout(() => { active.pause(); active.src = ""; }, 800);
      activeSlot.current = activeSlot.current === "A" ? "B" : "A";
      setCurrentIdx(idx);
      currentIdxRef.current = idx;
      const nextIdle = getIdle();
      nextIdle.src = CONFIG.videos[ni];
      nextIdle.load();
    };
  }, []);

  const handleEnded = useCallback(() => {
    advanceTo((currentIdxRef.current + 1) % CONFIG.videos.length);
  }, [advanceTo]);

  useEffect(() => {
    const vA = videoARef.current, vB = videoBRef.current;
    if (!vA || !vB) return;
    vA.addEventListener("ended", handleEnded);
    vB.addEventListener("ended", handleEnded);
    return () => { vA.removeEventListener("ended", handleEnded); vB.removeEventListener("ended", handleEnded); };
  }, [handleEnded]);

  const handleStart = () => {
    setStarted(true);
    const vid = videoARef.current;
    vid.src = CONFIG.videos[0];
    vid.style.opacity = "1";
    vid.play().catch(()=>{});
    if (audioRef.current) { audioRef.current.volume = CONFIG.audioVolume; audioRef.current.play().catch(()=>{}); }
    if (videoBRef.current) { videoBRef.current.src = CONFIG.videos[1 % CONFIG.videos.length]; videoBRef.current.load(); }
    if (!isMobile) { clearTimeout(idleTimer.current); idleTimer.current = setTimeout(() => setShowControls(false), 3500); }
  };

  const handleNext  = () => advanceTo((currentIdxRef.current + 1) % CONFIG.videos.length);
  const handlePause = () => { const v=getActive(); paused ? v.play().catch(()=>{}) : v.pause(); setPaused(p=>!p); };
  const handleMute  = () => { if (audioRef.current) audioRef.current.muted = !muted; setMuted(m=>!m); };
  const openInsta   = () => window.open(CONFIG.instagramUrl, "_blank", "noopener,noreferrer");

  return (
    <div style={{
      background:"#0a0a0a", color:"#f0f0e0",
      fontFamily:"'Press Start 2P',monospace",
      width:"100vw", height:"100vh",
      overflow:"hidden", position:"relative",
      cursor: isMobile ? "auto" : "none",
    }}>

      {/* ── Global styles & keyframes */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap');
        *, *::before, *::after { box-sizing:border-box; margin:0; padding:0; }
        html, body { background:#0a0a0a; overflow:hidden; height:100%; width:100%; }
        ::-webkit-scrollbar { display:none; }

        @keyframes floatUp {
          0%   { transform:translateY(0) rotate(0deg);  opacity:0; }
          10%  { opacity:0.7; }
          90%  { opacity:0.5; }
          100% { transform:translateY(-105vh) rotate(20deg); opacity:0; }
        }
        @keyframes ticker {
          0%   { transform:translateX(0); }
          100% { transform:translateX(-50%); }
        }
        @keyframes logoPulse {
          0%,100% { filter:drop-shadow(0 0 4px rgba(154,200,118,0.5)); }
          50%     { filter:drop-shadow(0 0 16px rgba(154,200,118,0.9)); }
        }
        @keyframes heartbeat {
          0%,100% { transform:scale(1); }
          40%     { transform:scale(1.25); }
          60%     { transform:scale(0.95); }
        }
        @keyframes scanPan {
          0%   { background-position:0 0; }
          100% { background-position:0 100%; }
        }
        @keyframes pixelFadeIn {
          0%   { opacity:0; transform:translateY(8px); }
          100% { opacity:1; transform:translateY(0); }
        }
        @keyframes cornerBlink {
          0%,100% { opacity:0.15; }
          50%     { opacity:0.5; }
        }
      `}</style>

      {!isMobile && <PixelCursor pos={cursorPos} />}

      {/* CRT vignette */}
      <div style={{
        position:"fixed", inset:0, zIndex:8, pointerEvents:"none",
        background:"radial-gradient(ellipse at center, transparent 48%, rgba(0,0,0,0.82) 100%)",
      }}/>
      {/* CRT scanlines */}
      <div style={{
        position:"fixed", inset:0, zIndex:9, pointerEvents:"none",
        background:"repeating-linear-gradient(to bottom,transparent,transparent 2px,rgba(0,0,0,0.12) 2px,rgba(0,0,0,0.12) 4px)",
      }}/>

      <audio ref={audioRef} src={CONFIG.audio} loop preload="auto"/>
      <video ref={videoARef} playsInline muted style={{ position:"fixed",inset:0,width:"100%",height:"100%",objectFit:"cover",zIndex:1,opacity:0,transition:"opacity 0.6s" }}/>
      <video ref={videoBRef} playsInline muted style={{ position:"fixed",inset:0,width:"100%",height:"100%",objectFit:"cover",zIndex:2,opacity:0,transition:"opacity 0.6s" }}/>

      {/* ══════════════════════════════════════════
          LANDING SCREEN
      ══════════════════════════════════════════ */}
      {!started && (
        <div style={{
          position:"fixed", inset:0, zIndex:20,
          display:"flex", flexDirection:"column",
          alignItems:"center", justifyContent:"center",
          background:"#0a0a0a",
          padding:"2rem 1rem",
          gap: isMobile ? "1.4rem" : "1.8rem",
          overflow:"hidden",
        }}>

          {/* Floating pixel particles */}
          <FloatingParticles />

          {/* Corner decorations */}
          <CornerDeco />

          {/* Logo — animated glow pulse */}
          <div style={{ animation:"logoPulse 2.8s ease-in-out infinite", zIndex:2 }}>
            <TisaLogoPixel size={isMobile ? 76 : 104} />
          </div>

          {/* Title */}
          <div style={{ textAlign:"center", zIndex:2, animation:"pixelFadeIn 0.8s ease both" }}>
            <div style={{
              fontSize: isMobile ? "1.5rem" : "clamp(1.5rem,4.5vw,2.6rem)",
              letterSpacing:"0.14em",
              textShadow:"0 0 8px #f0f0e0, 0 0 24px rgba(240,240,224,0.25)",
              lineHeight:1.5,
            }}>
              TISA<br/>HUGS
            </div>
            <div style={{
              marginTop:"0.75rem",
              fontSize: isMobile ? "0.36rem" : "0.5rem",
              color:"#444438",
              letterSpacing:"0.22em",
            }}>
              — a pixel embrace —
            </div>
          </div>

          {/* Press Start button */}
          <div style={{ zIndex:2, animation:"pixelFadeIn 0.8s 0.2s ease both" }}>
            <button
              onClick={handleStart}
              onMouseEnter={() => setStartHov(true)}
              onMouseLeave={() => setStartHov(false)}
              style={{
                fontFamily:"'Press Start 2P',monospace",
                fontSize: isMobile ? "0.55rem" : "clamp(0.58rem,1.8vw,0.82rem)",
                color: startHov ? "#f0f0e0" : "#0a0a0a",
                background: startHov ? "#0a0a0a" : "#f0f0e0",
                border:"4px solid #f0f0e0",
                padding: isMobile ? "0.85rem 1.4rem" : "1rem 2rem",
                cursor:"pointer", letterSpacing:"0.08em",
                boxShadow: startHov ? "4px 4px 0 #f0f0e0" : "4px 4px 0 #333330",
                lineHeight:1, touchAction:"manipulation",
              }}
            >
              <Blink>[ PRESS START ]</Blink>
            </button>
          </div>

          {/* Heartbeat counter */}
          <div style={{
            display:"flex", flexDirection:"column", alignItems:"center", gap:"0.6rem",
            zIndex:2, animation:"pixelFadeIn 0.8s 0.4s ease both",
          }}>
            <div style={{ animation:"heartbeat 1.8s ease-in-out infinite" }}>
              <PixelHeart size={isMobile ? 5 : 7} color="#9ac876"/>
            </div>
            <span style={{
              fontSize: isMobile ? "0.26rem" : "0.34rem",
              color:"#333330", letterSpacing:"0.12em",
            }}>
              {CONFIG.videos.length} HUGS · AROUND THE WORLD
            </span>
          </div>

          {/* Footer: credit + insta icon only */}
          <div style={{
            position:"absolute",
            bottom: isMobile ? "22px" : "20px",
            left:0, right:0,
            display:"flex", alignItems:"center", justifyContent:"center",
            gap:"0.8rem", zIndex:2,
          }}>
            <div style={{ display:"flex", alignItems:"center", gap:"0.35rem" }}>
              <span style={{ fontSize:"0.28rem", color:"#2a2a28", letterSpacing:"0.1em" }}>MADE WITH</span>
              <PixelHeart color="#5e7f48" size={3}/>
              <span style={{ fontSize:"0.28rem", color:"#2a2a28", letterSpacing:"0.1em" }}>BY SACHIN</span>
            </div>

            {/* Instagram — icon only, links to profile */}
            <button onClick={openInsta} title="Instagram @_sachinnnnn._"
              style={{
                background:"transparent", border:"none", cursor:"pointer",
                padding:"2px", display:"flex", alignItems:"center",
                touchAction:"manipulation", opacity:0.7,
              }}
              onMouseEnter={e => e.currentTarget.style.opacity="1"}
              onMouseLeave={e => e.currentTarget.style.opacity="0.7"}
            >
              <PixelInsta size={4}/>
            </button>
          </div>

          {/* Scrolling ticker at very bottom */}
          <PixelTicker />
        </div>
      )}

      {/* ══════════════════════════════════════════
          PLAYER — pixel animations overlay
      ══════════════════════════════════════════ */}
      {started && (
        <>
          {/* Top-left: animated logo mark */}
          <div style={{
            position:"fixed", top:14, left:14, zIndex:25,
            opacity: showControls ? 0.9 : 0,
            transition:"opacity 0.4s",
            animation:"logoPulse 3s ease-in-out infinite",
          }}>
            <TisaLogoPixel size={28}/>
          </div>

          {/* Top-right: insta icon only */}
          <div style={{
            position:"fixed", top:14, right:14, zIndex:25,
            opacity: showControls ? 0.8 : 0,
            transition:"opacity 0.4s",
          }}>
            <button onClick={openInsta} title="Instagram"
              style={{ background:"transparent", border:"none", cursor:"pointer", padding:0, touchAction:"manipulation" }}
              onMouseEnter={e => e.currentTarget.style.opacity="1"}
              onMouseLeave={e => e.currentTarget.style.opacity="0.8"}
            >
              <PixelInsta size={4}/>
            </button>
          </div>

          {/* Subtle heartbeat pixel in top-center while playing */}
          <div style={{
            position:"fixed", top:14, left:"50%", transform:"translateX(-50%)",
            zIndex:25,
            opacity: showControls ? 0 : 0.25,
            transition:"opacity 0.4s",
            animation:"heartbeat 2s ease-in-out infinite",
          }}>
            <PixelHeart size={5} color="#9ac876"/>
          </div>
        </>
      )}

      {/* ══════════════════════════════════════════
          CONTROL BAR
      ══════════════════════════════════════════ */}
      {started && (
        <div style={{
          position:"fixed", bottom:0, left:0, right:0, zIndex:30,
          background:"rgba(5,5,5,0.95)",
          borderTop:"3px solid #f0f0e0",
          padding: isMobile ? "0.6rem 0.9rem" : "0.75rem 1.4rem",
          transition:"opacity 0.4s ease, transform 0.4s ease",
          opacity: showControls ? 1 : 0,
          transform: showControls ? "translateY(0)" : "translateY(100%)",
        }}>

          {/* ── DESKTOP ── */}
          {!isMobile && (
            <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", gap:"1rem" }}>

              {/* Left: counter + dots */}
              <div style={{ display:"flex", flexDirection:"column", gap:"6px", flexShrink:0 }}>
                <span style={{ fontSize:"0.36rem", color:"#555548", letterSpacing:"0.08em" }}>
                  HUG {currentIdx+1} / {CONFIG.videos.length}
                </span>
                <div style={{ display:"flex", gap:"4px", flexWrap:"wrap", maxWidth:"140px" }}>
                  {CONFIG.videos.map((_,i) => (
                    <div key={i} style={{
                      width:7, height:7, flexShrink:0,
                      background: i===currentIdx ? "#f0f0e0" : "#222220",
                      boxShadow: i===currentIdx ? "0 0 5px #f0f0e0" : "none",
                      transition:"background 0.3s",
                    }}/>
                  ))}
                </div>
              </div>

              {/* Center: buttons */}
              <div style={{ display:"flex", gap:"0.5rem", alignItems:"center", flexShrink:0 }}>
                <PixelBtn onClick={handlePause}>[ {paused ? "PLAY " : "PAUSE"} ]</PixelBtn>
                <PixelBtn onClick={handleNext}>[ NEXT HUG ]</PixelBtn>
                <PixelBtn onClick={handleMute}>[ SOUND: {muted ? "OFF" : "ON "} ]</PixelBtn>
              </div>

              {/* Right: credit only (insta is top-right) */}
              <div style={{ display:"flex", alignItems:"center", gap:"0.35rem", flexShrink:0 }}>
                <span style={{ fontSize:"0.26rem", color:"#2a2a28", letterSpacing:"0.08em" }}>MADE WITH</span>
                <div style={{ animation:"heartbeat 1.8s ease-in-out infinite" }}>
                  <PixelHeart color="#5e7f48" size={3}/>
                </div>
                <span style={{ fontSize:"0.26rem", color:"#2a2a28", letterSpacing:"0.08em" }}>BY SACHIN</span>
              </div>
            </div>
          )}

          {/* ── MOBILE ── */}
          {isMobile && (
            <div style={{ display:"flex", flexDirection:"column", gap:"0.55rem" }}>

              {/* Row 1: counter + dots */}
              <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between" }}>
                <span style={{ fontSize:"0.34rem", color:"#555548", letterSpacing:"0.06em" }}>
                  HUG {currentIdx+1}/{CONFIG.videos.length}
                </span>
                <div style={{ display:"flex", gap:"3px", flexWrap:"wrap", maxWidth:"100px", justifyContent:"flex-end" }}>
                  {CONFIG.videos.map((_,i) => (
                    <div key={i} style={{
                      width:6, height:6, flexShrink:0,
                      background: i===currentIdx ? "#f0f0e0" : "#222220",
                      boxShadow: i===currentIdx ? "0 0 3px #f0f0e0" : "none",
                    }}/>
                  ))}
                </div>
              </div>

              {/* Row 2: buttons */}
              <div style={{ display:"flex", gap:"0.38rem", justifyContent:"center" }}>
                <PixelBtn onClick={handlePause} fs="0.36rem">[ {paused ? "PLAY" : "PAUSE"} ]</PixelBtn>
                <PixelBtn onClick={handleNext}  fs="0.36rem">[ NEXT ]</PixelBtn>
                <PixelBtn onClick={handleMute}  fs="0.36rem">[ {muted ? "MUTE" : "SND"} ]</PixelBtn>
              </div>

              {/* Row 3: credit */}
              <div style={{ display:"flex", alignItems:"center", justifyContent:"center", gap:"0.3rem" }}>
                <span style={{ fontSize:"0.24rem", color:"#2a2a28", letterSpacing:"0.06em" }}>MADE WITH</span>
                <PixelHeart color="#5e7f48" size={3}/>
                <span style={{ fontSize:"0.24rem", color:"#2a2a28", letterSpacing:"0.06em" }}>BY SACHIN</span>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}