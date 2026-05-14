import React, { useState, useEffect, useRef } from 'react'
import { Play, Pause, Square, MessageSquare } from 'lucide-react'

/**
 * Hook pour les effets sonores (Web Audio API)
 */
const useSFX = () => {
  const audioContext = useRef<AudioContext | null>(null)

  const playPop = () => {
    if (!audioContext.current) audioContext.current = new (window.AudioContext || (window as any).webkitAudioContext)()
    const ctx = audioContext.current
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'sine'
    osc.frequency.setValueAtTime(400, ctx.currentTime)
    osc.frequency.exponentialRampToValueAtTime(100, ctx.currentTime + 0.1)
    gain.gain.setValueAtTime(0.3, ctx.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.1)
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start()
    osc.stop(ctx.currentTime + 0.1)
  }

  const playSuccess = () => {
    if (!audioContext.current) audioContext.current = new (window.AudioContext || (window as any).webkitAudioContext)()
    const ctx = audioContext.current
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'triangle'
    osc.frequency.setValueAtTime(523.25, ctx.currentTime) // C5
    osc.frequency.setValueAtTime(659.25, ctx.currentTime + 0.1) // E5
    osc.frequency.setValueAtTime(783.99, ctx.currentTime + 0.2) // G5
    gain.gain.setValueAtTime(0.2, ctx.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.5)
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start()
    osc.stop(ctx.currentTime + 0.5)
  }

  const playRumble = () => {
    if (!audioContext.current) audioContext.current = new (window.AudioContext || (window as any).webkitAudioContext)()
    const ctx = audioContext.current
    const bufferSize = ctx.sampleRate * 2
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate)
    const data = buffer.getChannelData(0)
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1
    }
    const noise = ctx.createBufferSource()
    noise.buffer = buffer
    const filter = ctx.createBiquadFilter()
    filter.type = 'lowpass'
    filter.frequency.setValueAtTime(100, ctx.currentTime)
    const gain = ctx.createGain()
    gain.gain.setValueAtTime(0.1, ctx.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 1.5)
    noise.connect(filter)
    filter.connect(gain)
    gain.connect(ctx.destination)
    noise.start()
  }

  const playAlarm = () => {
    if (!audioContext.current) audioContext.current = new (window.AudioContext || (window as any).webkitAudioContext)()
    const ctx = audioContext.current
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'sawtooth'
    osc.frequency.setValueAtTime(440, ctx.currentTime)
    osc.frequency.linearRampToValueAtTime(880, ctx.currentTime + 0.1)
    osc.frequency.linearRampToValueAtTime(440, ctx.currentTime + 0.2)
    osc.frequency.linearRampToValueAtTime(880, ctx.currentTime + 0.3)
    gain.gain.setValueAtTime(0.1, ctx.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.5)
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start()
    osc.stop(ctx.currentTime + 0.5)
  }

  const playMagic = () => {
    const ctx = new (window.AudioContext || (window as any).webkitAudioContext)()
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.type = 'triangle'
    osc.frequency.setValueAtTime(440, ctx.currentTime)
    osc.frequency.exponentialRampToValueAtTime(1760, ctx.currentTime + 0.5)
    gain.gain.setValueAtTime(0.1, ctx.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.8)
    osc.start()
    osc.stop(ctx.currentTime + 0.8)
  }

  const playMoney = () => {
    const ctx = new (window.AudioContext || (window as any).webkitAudioContext)()

    // Part 1: The "Cha" (Mechanical)
    const noise = ctx.createBufferSource();
    const bufferSize = ctx.sampleRate * 0.05;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;
    noise.buffer = buffer;
    const noiseGain = ctx.createGain();
    noise.connect(noiseGain);
    noiseGain.connect(ctx.destination);
    noiseGain.gain.setValueAtTime(0.05, ctx.currentTime);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.05);
    noise.start();

    // Part 2: The "Ching" (Bell)
    const osc = ctx.createOscillator();
    const oscGain = ctx.createGain();
    osc.connect(oscGain);
    oscGain.connect(ctx.destination);
    osc.type = 'sine';
    osc.frequency.setValueAtTime(2500, ctx.currentTime + 0.05);
    oscGain.gain.setValueAtTime(0, ctx.currentTime);
    oscGain.gain.setValueAtTime(0.1, ctx.currentTime + 0.05);
    oscGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.4);
    osc.start(ctx.currentTime + 0.05);
    osc.stop(ctx.currentTime + 0.4);
  }

  const playSnap = () => {
    if (!audioContext.current) audioContext.current = new (window.AudioContext || (window as any).webkitAudioContext)()
    const ctx = audioContext.current
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'triangle'
    osc.frequency.setValueAtTime(800, ctx.currentTime)
    osc.frequency.exponentialRampToValueAtTime(1200, ctx.currentTime + 0.05)
    gain.gain.setValueAtTime(0.1, ctx.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.1)
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start()
    osc.stop(ctx.currentTime + 0.1)
  }

  return { playPop, playSuccess, playRumble, playAlarm, playMagic, playMoney, playSnap }
}

// --- CONFIGURATION GLOBALE DU FOND (CSS pur pour réactivité totale) ---
const THEME_BG = "radial-gradient(circle at top, #3730a3, #0f172a, #020617)"; // Indigo-800 vers noir

export const IntroVideo = () => {
  const [isExportMode, setIsExportMode] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isPaused, setIsPaused] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const audioRef = useRef<HTMLAudioElement>(null)
  const requestRef = useRef<number>()
  const lastTimeRef = useRef<number>()
  const playedSFX = useRef<Set<string>>(new Set())
  const { playPop, playSuccess, playRumble, playAlarm, playMagic, playMoney, playSnap } = useSFX()

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === 'e') setIsExportMode(prev => !prev)
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  const T = {
    STRESS_START: 2000,
    ICON_1: 3000,
    ICON_2: 5000,
    ICON_3: 7000,
    ICON_4: 10000,
    CHAOS_START: 12000,
    PILOT_TRANSITION: 17000,
    PILOT_DEVICES: 22000,
    SHOWCASE_STOCK: 27000,
    SHOWCASE_ALERTS: 29000,
    SHOWCASE_CLIENTS: 31000,
    SHOWCASE_FOURN: 33000,
    SHOWCASE_BILLING: 34000,
    SHOWCASE_RECU: 36000,
    SHOWCASE_REPORTING: 38000,
    SHOWCASE_ADAPTATION: 43500,
    CTA: 47000,
  }

  const icons = [
    { src: '/marketing/icons/stock.png', label: 'Stock', x: -120, y: -160, t: T.ICON_1 },
    { src: '/marketing/sda3_khlas.png', label: 'Paiements', x: 120, y: -120, t: T.ICON_2 },
    { src: '/marketing/approvisionnement.png', label: 'Approvisionnement', x: 120, y: 140, t: T.ICON_3 },
    { src: '/marketing/icons/billing.png', label: 'Facturation', x: -120, y: 180, t: T.ICON_4 },
  ]

  const animate = (time: number) => {
    if (isPaused || !isPlaying) return
    if (!lastTimeRef.current) lastTimeRef.current = time

    if (audioRef.current) {
      const audioTime = audioRef.current.currentTime * 1000
      setCurrentTime(audioTime)

      const checkSFX = (id: string, t: number, fn: () => void) => {
        if (audioTime >= t && !playedSFX.current.has(id)) {
          fn()
          playedSFX.current.add(id)
        }
      }

      checkSFX('money1', 200, playMoney)
      checkSFX('money2', 800, playMoney)
      checkSFX('rumble', T.STRESS_START, playRumble)
      checkSFX('p1', T.ICON_1, playPop)
      checkSFX('p2', T.ICON_2, playPop)
      checkSFX('p3', T.ICON_3, playPop)
      checkSFX('p4', T.ICON_4, playPop)
      checkSFX('alarm', T.CHAOS_START, playAlarm)
      checkSFX('success_intro', T.PILOT_TRANSITION, playSuccess)
      checkSFX('s_stock', T.SHOWCASE_STOCK, playSnap)
      checkSFX('s_alerts', T.SHOWCASE_ALERTS, playSnap)
      checkSFX('s_clients', T.SHOWCASE_CLIENTS, playSnap)
      checkSFX('s_fourn', T.SHOWCASE_FOURN, playSnap)
      checkSFX('s_billing', T.SHOWCASE_BILLING, playSnap)
      checkSFX('s_recu', T.SHOWCASE_RECU, playSnap)
      checkSFX('s_reporting', T.SHOWCASE_REPORTING, playSnap)
      checkSFX('magic_cta', T.CTA, playMagic)
    }

    lastTimeRef.current = time
    requestRef.current = requestAnimationFrame(animate)
  }

  useEffect(() => {
    if (isPlaying && !isPaused) requestRef.current = requestAnimationFrame(animate)
    return () => { if (requestRef.current) cancelAnimationFrame(requestRef.current) }
  }, [isPlaying, isPaused])

  const startAnimation = () => {
    setIsPlaying(true)
    setIsPaused(false)
    setCurrentTime(0)
    playedSFX.current.clear()
    if (audioRef.current) {
      audioRef.current.currentTime = 0
      audioRef.current.play()
    }
  }

  const togglePause = () => {
    setIsPaused(!isPaused)
    if (audioRef.current) {
      if (!isPaused) audioRef.current.pause()
      else audioRef.current.play()
    }
  }

  return (
    <div className={`flex flex-col items-center justify-center min-h-screen ${isExportMode ? 'bg-slate-200' : 'bg-slate-950'} p-4 font-sans text-slate-100 transition-colors duration-500`}>
      <style>{`
        @keyframes watermark-vertical {
          0% { top: 25%; left: 50%; transform: translateX(-50%); }
          50% { top: 70%; left: 50%; transform: translateX(-50%); }
          100% { top: 25%; left: 50%; transform: translateX(-50%); }
        }
        .animate-watermark-v {
          animation: watermark-vertical 10s ease-in-out infinite;
        }
      `}</style>
      <audio ref={audioRef} src="/marketing/vo.mp3" />

      {/* Mode Export Toggle Button (Hidden in Export Mode) */}
      {!isExportMode && (
        <button
          onClick={() => setIsExportMode(true)}
          className="fixed top-4 left-4 z-[200] bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-full text-xs font-bold shadow-xl flex items-center gap-2 transition-all active:scale-95"
        >
          🚀 Passer en mode EXPORT (9:16)
        </button>
      )}

      {isExportMode && (
        <div className="fixed top-4 left-4 z-[200] opacity-0 hover:opacity-100 transition-opacity">
          <button
            onClick={() => setIsExportMode(false)}
            className="bg-white/10 backdrop-blur-md text-white px-4 py-2 rounded-full text-xs font-bold border border-white/20"
          >
            Quitter le mode Export (ou presser 'E')
          </button>
        </div>
      )}

      <div
        id="video-container"
        className={`relative w-[360px] h-[640px] overflow-hidden transition-all duration-500 ${isExportMode ? 'rounded-none border-0 shadow-none scale-100' : 'shadow-2xl rounded-[2.5rem] border-4 border-slate-800 scale-95'}`}
      >

        {/* --- LE FOND MAÎTRE UNIQUE --- */}
        <div className="absolute inset-0 z-0" style={{ background: THEME_BG }} />
        
        {/* Arrière-plan Tech Global (de la Transition jusqu'au CTA) */}
        <div className={`absolute inset-0 z-0 transition-opacity duration-1000 ${currentTime >= T.PILOT_TRANSITION && currentTime < T.CTA ? 'opacity-25' : 'opacity-0'} pointer-events-none overflow-hidden`}>
          <img 
            src="/marketing/04_tech_bg.png" 
            className={`w-full h-full object-cover blur-[1px] transition-transform duration-[20000ms] linear ${isPlaying ? 'scale-110 translate-y-[-5%]' : 'scale-100'}`} 
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/20 via-transparent to-slate-950/20" />
        </div>

        {/* --- FILIGRANE DE PROTECTION DYNAMIQUE (VERTICAL CENTER) --- */}
        <div className="absolute z-[100] flex flex-col items-center opacity-70 pointer-events-none select-none animate-watermark-v mix-blend-difference">
          <div className="flex items-center gap-2">
            <img src="/marketing/logo.svg" className="w-5 h-5 grayscale invert opacity-90" />
            <span className="text-[10px] font-black text-white tracking-[0.2em] uppercase whitespace-nowrap">PilotCommerce</span>
          </div>
          <span className="text-[9px] font-bold text-white/80 tracking-widest mt-1">By @sarlaa.ai</span>
        </div>

        {/* Play Overlay (Initial) */}
        {!isPlaying && (
          <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
            <button onClick={startAnimation} className="w-20 h-20 bg-indigo-600 text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-105 transition-transform">
              <Play size={32} fill="currentColor" />
            </button>
          </div>
        )}

        {/* Contrôles Interactifs (Pendant la lecture - Masqués en mode export) */}
        {isPlaying && !isExportMode && (
          <div className="absolute top-4 right-4 z-[100] flex gap-2">
            <button
              onClick={togglePause}
              className="w-10 h-10 bg-black/40 backdrop-blur-md text-white rounded-full flex items-center justify-center border border-white/20 hover:bg-black/60 transition-colors"
            >
              {isPaused ? <Play size={18} fill="currentColor" /> : <Pause size={18} fill="currentColor" />}
            </button>
            <button
              onClick={() => { setIsPlaying(false); setCurrentTime(0); if (audioRef.current) { audioRef.current.pause(); audioRef.current.currentTime = 0; } }}
              className="w-10 h-10 bg-red-600/40 backdrop-blur-md text-white rounded-full flex items-center justify-center border border-white/20 hover:bg-red-600/60 transition-colors"
            >
              <Square size={18} fill="currentColor" />
            </button>
          </div>
        )}

        {/* --- SCÈNE 1 : HOOK --- */}
        <div className={`absolute inset-0 bg-transparent transition-opacity duration-700 ${currentTime < T.STRESS_START ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
          <div className={`absolute inset-0 transition-transform duration-[4000ms] ${currentTime > 0 ? 'scale-110' : 'scale-100'}`}>
            <img src="/marketing/01_hook_v3.png" className="w-full h-full object-cover opacity-60" />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
          <div className="absolute inset-0 flex flex-col items-center justify-center px-8 text-center z-20">
            <h1 className="text-4xl font-black text-white leading-tight drop-shadow-2xl animate-in fade-in zoom-in-50 duration-1000">
              L'activité commerciale <br />
              <span className="text-indigo-400 font-serif italic text-6xl leading-none inline-block mt-4 animate-bounce delay-700">m7arka ?</span>
            </h1>
          </div>

          {/* 2 Money Packets - Restored Original Style & Animation */}
          {isPlaying && (
            <div className="absolute inset-0 z-30 pointer-events-none">
              {[0, 1].map((_, i) => (
                <div key={i} className={`absolute ${isPlaying ? 'animate-money-pass-v2' : ''} opacity-0`} style={{ animationDelay: `${0.2 + i * 0.6}s`, top: '40%', left: '5%' }}>
                  <div className="bg-emerald-500/20 p-1 rounded-lg border border-emerald-500/30 backdrop-blur-sm">
                    <img src="/marketing/mad_bill.png" className="w-16 h-auto" />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* --- SCÈNE 2 : STRESS --- */}
        <div className={`absolute inset-0 bg-transparent transition-all duration-700 ${currentTime >= T.STRESS_START && currentTime < T.PILOT_TRANSITION ? 'opacity-100 scale-100 rotate-0' : 'opacity-0 scale-150 rotate-12 pointer-events-none'}`}>
          <div className="absolute inset-0 bg-red-950/20 mix-blend-overlay animate-pulse" />
          <div className="absolute inset-0 flex items-center justify-center">
            <img src="/marketing/02_stressed_abstract.png" className="w-[85%] h-auto transition-transform duration-[5000ms] scale-110" />
          </div>
          {/* Titre Scène 2 (Walakin) - Centré Verticalement dans la zone haute */}
          {currentTime >= T.STRESS_START && currentTime < T.PILOT_TRANSITION && (
            <div className="absolute top-16 left-1/2 -translate-x-1/2 w-full text-center z-50">
              <h1 className="text-xl font-black text-white leading-tight drop-shadow-[0_2px_10px_rgba(0,0,0,1)]">
                <span className="animate-in fade-in slide-in-from-top-10 duration-1000 inline-block">Walakin nta</span> <br /> <span className="text-red-500 font-serif italic text-2xl leading-none animate-pulse">katb9a mrwn...</span>
              </h1>
            </div>
          )}

          {/* Icônes de Douleur (Format Large) */}
          {icons.map((icon, index) => {
            const painPoints = [
              "mrwn stock",
              "sda3 khlas",
              "gestion d approvisionnement",
              "getsion facturation et paiement"
            ];
            const positions = [
              { x: -95, y: -130 }, // TL
              { x: 95, y: -130 },  // TR
              { x: 95, y: 130 },   // BR
              { x: -95, y: 130 }   // BL
            ];
            const pos = positions[index];
            const nextIconT = icons[index + 1]?.t || T.CHAOS_START;
            const isHighlighted = currentTime >= icon.t && currentTime < nextIconT;

            return (
              <div
                key={index}
                className="absolute flex flex-col items-center gap-2"
                style={{
                  left: '50%', top: '50%',
                  transform: `translate(${pos.x}px, ${pos.y}px) translateX(-50%) translateY(-50%)`,
                  opacity: currentTime >= icon.t ? 1 : 0,
                  transition: 'all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)',
                  width: '130px',
                  zIndex: 40
                }}
              >
                <div className={`w-20 h-20 bg-white rounded-full flex items-center justify-center border-2 border-slate-100 shadow-2xl ${isHighlighted ? 'animate-bounce shadow-indigo-500/50' : ''}`}>
                  <img src={icon.src} className="w-14 h-14 object-contain" />
                </div>
                <span className={`bg-red-600 px-2 py-1 rounded-lg text-[9px] font-black text-white shadow-xl uppercase text-center w-full leading-tight break-words transition-transform ${isHighlighted ? 'scale-110' : 'scale-100'}`}>
                  {painPoints[index]}
                </span>
              </div>
            );
          })}

          {/* Message Central (Effet IMPACT) */}
          {currentTime >= T.CHAOS_START && (
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[60] w-full flex justify-center px-10">
              <div className="bg-slate-900/90 backdrop-blur-3xl p-8 rounded-[3rem] border-2 border-red-500 shadow-[0_0_80px_rgba(239,68,68,0.4)] animate-in zoom-in-150 duration-700 text-center max-w-[260px] ring-4 ring-red-500/20 animate-pulse">
                <h1 className="text-2xl font-black text-white leading-none tracking-tighter drop-shadow-2xl">
                  Pas de rapports <br /> <span className="text-red-500 italic text-3xl">visuels clairs</span>
                </h1>
              </div>
            </div>
          )}
        </div>

        {/* --- SCÈNE 3 : LOGO PILOTCOMMERCE (TRANSITION SOLUTION) --- */}
        <div className={`absolute inset-0 bg-transparent flex flex-col items-center justify-center transition-all duration-1000 ${currentTime >= T.PILOT_TRANSITION && currentTime < T.PILOT_DEVICES ? 'opacity-100 scale-100' : 'opacity-0 scale-90 pointer-events-none'}`}>
          <div className="flex flex-col items-center -translate-y-10 z-10">
            <div className="flex flex-col items-center animate-in zoom-in-50 duration-1000">
              <div className="w-32 h-32 bg-indigo-600 rounded-[2.5rem] flex items-center justify-center shadow-2xl overflow-hidden p-6 border-4 border-white/20 mt-8">
                <img src="/marketing/logo.svg" className="w-full h-auto object-contain animate-logo-clink" />
              </div>
              <h2 className="text-4xl font-black text-white tracking-tighter mt-8">PilotCommerce</h2>
              <div className="w-24 h-1 bg-indigo-500 rounded-full mt-4 animate-pulse" />
            </div>

            <div className={`mt-14 px-8 text-center transition-all duration-1000 ${currentTime >= T.PILOT_TRANSITION + 2000 ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
              <div className="p-8 bg-slate-900/60 backdrop-blur-3xl rounded-[3rem] border-2 border-emerald-500/30 shadow-[0_0_50px_rgba(16,185,129,0.2)] ring-1 ring-emerald-500/20 animate-glow-emerald">
                <p className="text-2xl font-black text-white leading-tight">
                  3aynk li <span className="text-emerald-400">makatn3asch</span> <br />
                  <span className="text-emerald-500/80 text-lg font-medium italic opacity-90">3la l'activité dyalk</span>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* --- SCÈNE 4 : PC & MOBILE COMBINÉ (DYNAMIQUE & BRANDED) --- */}
        <div className={`absolute inset-0 bg-transparent flex flex-col items-center justify-center transition-all duration-1000 ${currentTime >= T.PILOT_DEVICES && currentTime < T.SHOWCASE_STOCK ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
          <div className="relative w-full h-full flex flex-col items-center justify-center p-6 pt-24">

            {/* Laptop Mockup Large */}
            <div className={`relative w-[90%] bg-slate-800 rounded-t-2xl p-1.5 border-x-4 border-t-4 border-slate-700 shadow-2xl transition-all duration-1000 ${currentTime >= T.PILOT_DEVICES + 500 ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-20 scale-95'}`}>
              <div className="w-full aspect-[16/10] bg-slate-900 rounded-lg overflow-hidden relative">
                <img src="/marketing/captures/stock_pc.jpg" className="w-full h-full object-cover" />
                {/* Check Overlay Laptop */}
                {currentTime >= T.PILOT_DEVICES + 1200 && (
                  <div className="absolute inset-0 flex items-center justify-center bg-indigo-600/20 backdrop-blur-[2px] animate-in fade-in duration-500">
                    <div className="bg-white rounded-full p-2 shadow-2xl animate-in zoom-in duration-500 scale-150">
                      <svg className="w-8 h-8 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={4}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                    </div>
                  </div>
                )}
              </div>
              <div className="absolute -bottom-3 -left-6 -right-6 h-3 bg-slate-700 rounded-full" />
            </div>

            {/* Smartphone Mockup Large */}
            <div className={`absolute bottom-24 right-4 w-[48%] bg-slate-900 rounded-[2.5rem] p-2 border-4 border-slate-800 shadow-[0_30px_60px_rgba(0,0,0,0.6)] transition-all duration-1000 ${currentTime >= T.PILOT_DEVICES + 1800 ? 'opacity-100 translate-x-0 rotate-0 scale-100' : 'opacity-0 translate-x-40 rotate-6 scale-90'}`}>
              <div className="w-full aspect-[9/19.5] bg-slate-950 rounded-[2rem] overflow-hidden relative">
                <img src="/marketing/captures/stock_mobile.jpg" className="w-full h-full object-cover" />
                {/* Check Overlay Mobile */}
                {currentTime >= T.PILOT_DEVICES + 2500 && (
                  <div className="absolute inset-0 flex items-center justify-center bg-indigo-600/10 backdrop-blur-[1px] animate-in fade-in duration-500">
                    <div className="bg-white rounded-full p-1.5 shadow-2xl animate-in zoom-in duration-500 scale-125">
                      <svg className="w-6 h-6 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={4}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                    </div>
                  </div>
                )}
              </div>
              <div className="absolute top-4 left-1/2 -translate-x-1/2 w-12 h-4 bg-slate-800 rounded-full" />
            </div>

            <div className="absolute top-24 text-center px-4 animate-in fade-in slide-in-from-top-4 duration-1000">
              <h1 className="text-2xl font-black text-white leading-tight">
                Consultable partout <br />
                <span className="text-indigo-400 text-lg italic tracking-wide drop-shadow-lg">PC & Portable</span>
              </h1>
            </div>
          </div>
        </div>

        {/* --- SCÈNES SYSTÈME (Standardisées avec Safe Zone) --- */}
        {[
          { t: T.SHOWCASE_STOCK, next: T.SHOWCASE_ALERTS, title: "Actualisation de stock", img: "/marketing/captures/stock_mvm_mobile.jpg" },
          { t: T.SHOWCASE_ALERTS, next: T.SHOWCASE_CLIENTS, title: "Gestion d'alertes", img: "/marketing/captures/stock_mobile.jpg" },
          { t: T.SHOWCASE_CLIENTS, next: T.SHOWCASE_FOURN, title: "Les états clients", img: "/marketing/captures/etat_cli.jpg" },
          { t: T.SHOWCASE_FOURN, next: T.SHOWCASE_BILLING, title: "Les états fournisseurs", img: "/marketing/captures/etat_fourn.jpg" },
          { t: T.SHOWCASE_BILLING, next: T.SHOWCASE_RECU, title: "Facturation professionnelle", img: "/marketing/captures/facture.jpg" },
          { t: T.SHOWCASE_RECU, next: T.SHOWCASE_REPORTING, title: "Reçus de paiement", img: "/marketing/captures/recu.jpg" },
        ].map((scene, i) => (
          <div key={i} className={`absolute inset-0 bg-transparent flex flex-col items-center justify-start pt-20 transition-all duration-500 ${currentTime >= scene.t && currentTime < scene.next ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
            <div className="text-center mb-8 px-6">
              <h1 className="text-xl font-black text-white leading-tight drop-shadow-xl uppercase tracking-tight">{scene.title}</h1>
            </div>
            <div className="w-full flex items-center justify-center px-8">
              <div className="relative w-full max-w-[220px] h-[380px] bg-slate-900 rounded-[2.5rem] shadow-2xl border-4 border-slate-800 ring-1 ring-white/10 overflow-hidden">
                <div className={`w-full h-full ${scene.contain ? 'bg-white' : 'bg-slate-950'} rounded-[1.8rem] overflow-hidden relative`}>
                  <img src={scene.img} className={`w-full h-full ${scene.contain ? 'object-contain' : 'object-cover'} object-top`} />
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* --- SCÈNE 8 : REPORTING (VIDEO) --- */}
        <div className={`absolute inset-0 bg-transparent flex flex-col items-center justify-start pt-20 transition-all duration-500 ${currentTime >= T.SHOWCASE_REPORTING && currentTime < T.SHOWCASE_ADAPTATION ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
          <div className="text-center mb-8 px-6">
            <h1 className="text-xl font-black text-white leading-tight uppercase tracking-tight">Système de Reporting</h1>
          </div>
          <div className="w-full flex items-center justify-center px-8">
            <div className="relative w-full max-w-[220px] h-[380px] bg-slate-900 rounded-[2.5rem] shadow-2xl border-4 border-slate-800 ring-1 ring-white/10 overflow-hidden">
              <div className="w-full h-full bg-slate-950 rounded-[1.8rem] overflow-hidden relative">
                <video src="/marketing/captures/dashboard.mp4" className="w-full h-full object-cover object-top opacity-90" autoPlay muted loop playsInline />

                {/* --- OVERLAYS DÉCISION (38.5s - 42.5s) --- */}
                <div className="absolute inset-0 pointer-events-none p-6 z-20">
                  <div className={`absolute top-12 left-4 bg-indigo-600/90 backdrop-blur-sm text-white px-3 py-1.5 rounded-lg shadow-xl font-bold text-[10px] transition-all duration-700 transform ${currentTime >= 38500 && currentTime < 42500 ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`}>
                    📊 Rentabilité calculée
                  </div>
                  <div className={`absolute top-1/2 right-4 -translate-y-1/2 bg-emerald-600/90 backdrop-blur-sm text-white px-3 py-1.5 rounded-lg shadow-xl font-bold text-[10px] transition-all duration-700 transform ${currentTime >= 39500 && currentTime < 42500 ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}>
                    🏆 Top Produits
                  </div>
                  <div className={`absolute bottom-16 left-4 bg-amber-600/90 backdrop-blur-sm text-white px-3 py-1.5 rounded-lg shadow-xl font-bold text-[10px] transition-all duration-700 transform ${currentTime >= 40500 && currentTime < 42500 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                    💰 Cash Flow
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>


        {/* --- SCÈNE 9 : ADAPTATION --- */}
        <div className={`absolute inset-0 bg-transparent flex flex-col items-center justify-center transition-all duration-1000 ${currentTime >= T.SHOWCASE_ADAPTATION && currentTime < T.CTA ? 'opacity-100 scale-100' : 'opacity-0 scale-110 pointer-events-none'}`}>
          <div className="text-center mb-12 px-6">
            <h1 className="text-4xl font-black text-white leading-tight">
              Système <br />
              <span className="text-indigo-400 animate-pulse inline-block">adaptable</span>
            </h1>
            <p className="text-indigo-200 mt-4">Sur mesure pour votre domaine d'activité</p>
          </div>
          <div className="grid grid-cols-3 gap-6 p-6">
            {[
              { icon: "🏪", label: "Magasin" }, { icon: "🏗️", label: "Industrie" }, { icon: "🏥", label: "Santé" },
              { icon: "🍽️", label: "Resto" }, { icon: "📦", label: "Dépôt" }, { icon: "🛠️", label: "Services" }
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center gap-2 animate-in zoom-in duration-500" style={{ animationDelay: `${item.label === 'Magasin' ? 0 : i * 100}ms` }}>
                <div className={`w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center text-3xl shadow-xl border border-white/10 animate-float`} style={{ animationDelay: `${i * 200}ms` }}>
                  {item.icon}
                </div>
                <span className="text-xs text-indigo-300 font-medium">{item.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* --- SCÈNE 10 : CTA (SAFE ZONE MAXIMALE POUR META ADS) --- */}
        <div className={`absolute inset-0 bg-transparent flex flex-col items-center justify-start pt-20 transition-all duration-1000 ${currentTime >= T.CTA ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
          {/* Arrière-plan Personnage Soulagé (Cohérence & Sécurité) */}
          <div className="absolute inset-0 z-0 opacity-40 overflow-hidden pointer-events-none">
            <img
              src="/marketing/03_relieved.png"
              className={`w-full h-full object-cover blur-[1px] transition-transform duration-[8000ms] ease-out ${currentTime >= T.CTA ? 'scale-110' : 'scale-100'}`}
            />
            {/* Overlay Gradient pour fondre l'image avec le thème */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-950/40 to-slate-950" />
          </div>

          <div className="text-center px-8 flex flex-col items-center gap-6 z-10">

            {/* Signature de Marque - Moitié Supérieure */}
            <div className="flex flex-col items-center animate-in zoom-in-50 duration-1000 mb-2">
              <div className="w-20 h-20 bg-indigo-600 rounded-[1.5rem] flex items-center justify-center shadow-2xl overflow-hidden p-3 border-4 border-white/10">
                <img src="/marketing/logo.svg" className="w-full h-auto object-contain animate-logo-clink" />
              </div>
              <h2 className="text-xl font-black text-white tracking-tighter mt-3 uppercase">PilotCommerce</h2>
              <div className="w-10 h-1 bg-indigo-500 rounded-full mt-1" />
            </div>

            <h1 className="text-3xl font-black text-white leading-tight tracking-tighter mb-2">Prêt à <br /><span className="text-indigo-400 italic text-4xl">décoller ?</span></h1>

            <div className="w-full space-y-4 mb-24 px-8">
              <div className="inline-block bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/20 animate-bounce">
                <span className="text-xs font-bold text-indigo-300 tracking-widest uppercase">✨ Essai Gratuit</span>
              </div>

              <button
                onClick={() => window.open('https://wa.me/212600000000', '_blank')}
                className="w-[220px] mx-auto bg-[#25D366] text-white px-4 py-2.5 rounded-[1rem] text-sm font-black shadow-[0_15px_30px_rgba(37,211,102,0.3)] flex items-center justify-center gap-2 active:scale-95 transition-all hover:bg-[#20ba5a] relative overflow-hidden group animate-pulse-subtle"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full animate-shimmer" />
                <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center flex-shrink-0 shadow-lg z-10">
                  <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-[#25D366]"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.72.94 3.659 1.437 5.634 1.437h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>
                </div>
                <span className="z-10 tracking-tight">Contactez-nous sur WhatsApp</span>
              </button>
            </div>
          </div>
        </div>

        {/* Seek Bar (Hidden in Export Mode) */}
        {isPlaying && !isExportMode && (
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/10 z-[120] cursor-pointer group hover:h-3 transition-all" onClick={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const pct = x / rect.width;
            const total = T.CTA + 3000;
            const newTime = pct * total;
            setCurrentTime(newTime);
            if (audioRef.current) audioRef.current.currentTime = newTime / 1000;
          }}>
            <div className="h-full bg-indigo-500 relative" style={{ width: `${Math.min(100, (currentTime / (T.CTA + 3000)) * 100)}%` }}>
              <div className="absolute right-0 top-0 bottom-0 w-1 bg-white opacity-0 group-hover:opacity-100" />
            </div>
          </div>
        )}

        <style dangerouslySetInnerHTML={{
          __html: `
          @keyframes money-pass-v2 {
            0% { transform: translate(-150px, 350px) rotate(-30deg) scale(0.6); opacity: 0; }
            15% { opacity: 1; }
            85% { opacity: 1; }
            100% { transform: translate(450px, -350px) rotate(30deg) scale(1.2); opacity: 0; }
          }
          .animate-money-pass-v2 { animation: money-pass-v2 1.2s linear forwards; }
          @keyframes scroll-capture {
            0% { transform: translateY(0); }
            100% { transform: translateY(-50%); }
          }
          .animate-scroll-capture { animation: scroll-capture 20s infinite linear; }
          
          @keyframes glow-emerald {
            0%, 100% { box-shadow: 0 0 20px rgba(16, 185, 129, 0.2); border-color: rgba(16, 185, 129, 0.4); }
            50% { box-shadow: 0 0 40px rgba(16, 185, 129, 0.6); border-color: rgba(16, 185, 129, 0.8); }
          }
          .animate-glow-emerald { animation: glow-emerald 3s infinite ease-in-out; }

          @keyframes logo-clink {
            0%, 100% { filter: brightness(1) drop-shadow(0 0 0px white); transform: scale(1); }
            50% { filter: brightness(1.4) drop-shadow(0 0 15px rgba(255,255,255,0.4)); transform: scale(1.05); }
          }
          .animate-logo-clink { animation: logo-clink 4s infinite ease-in-out; }

          @keyframes float {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-10px); }
          }
          .animate-float { animation: float 3s infinite ease-in-out; }

          @keyframes shimmer {
            0% { transform: translateX(-100%) skewX(-15deg); }
            50%, 100% { transform: translateX(200%) skewX(-15deg); }
          }
          .animate-shimmer { animation: shimmer 3s infinite ease-in-out; }

          @keyframes pulse-subtle {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.02); }
          }
          .animate-pulse-subtle { animation: pulse-subtle 2s infinite ease-in-out; }
        `}} />
      </div>

      {/* Time Display (Hidden in Export Mode) */}
      {!isExportMode && (
        <div className="fixed bottom-4 right-4 bg-black/80 text-white p-2 rounded text-[10px] font-mono">{(currentTime / 1000).toFixed(2)}s</div>
      )}
    </div>
  )
}
